import { createHmac, timingSafeEqual } from 'node:crypto'
import { config } from '../config/env.js'
import { query } from './db.js'
import { canViewCatalog } from './relationship.js'
import { getSupplierIdForRequest, getRestaurantIdForRequest } from './rbac.js'

/** L5: Keep leaked object URLs short-lived (1h). */
const DEFAULT_SIGNED_URL_TTL_SEC = 3600

function computeObjectAccessSig(secret, fileKey, exp) {
  return createHmac('sha256', secret).update(`${fileKey}:${exp}`).digest('hex')
}

/**
 * @param {string} fileKey
 * @param {number} [expiresInSec]
 * @returns {{ exp: string; sig: string }}
 */
export function signObjectAccessParams(fileKey, expiresInSec = DEFAULT_SIGNED_URL_TTL_SEC) {
  const exp = String(Math.floor(Date.now() / 1000) + expiresInSec)
  const sig = computeObjectAccessSig(config.SESSION_SECRET, fileKey, exp)
  return { exp, sig }
}

/**
 * Append signed access params to an API proxy object URL.
 * @param {string} url
 * @param {string} fileKey
 */
export function appendObjectAccessSignature(url, fileKey) {
  const { exp, sig } = signObjectAccessParams(fileKey)
  const sep = url.includes('?') ? '&' : '?'
  return `${url}${sep}exp=${encodeURIComponent(exp)}&sig=${encodeURIComponent(sig)}`
}

/** True when this server issued the signature, whether or not it has expired since. */
function isAuthenticObjectSignature(fileKey, expRaw, sigRaw) {
  if (!expRaw || !sigRaw || !config.SESSION_SECRET) return false
  const exp = Number.parseInt(String(expRaw), 10)
  if (!Number.isFinite(exp)) return false
  const expected = computeObjectAccessSig(config.SESSION_SECRET, fileKey, String(exp))
  try {
    const a = Buffer.from(String(sigRaw))
    const b = Buffer.from(expected)
    if (a.length !== b.length) return false
    return timingSafeEqual(a, b)
  } catch {
    return false
  }
}

function verifySignedObjectAccess(fileKey, expRaw, sigRaw) {
  if (!isAuthenticObjectSignature(fileKey, expRaw, sigRaw)) return false
  return Number.parseInt(String(expRaw), 10) > Math.floor(Date.now() / 1000)
}

const STORED_IMAGE_FIELD = /(image|thumb|logo|photo)_?\w*url$/i

/**
 * Express `json replacer`. Image columns store the signed URL returned at upload time, which expires
 * after an hour, so renew it whenever it is sent to a client that is allowed to read the row.
 * Only URLs carrying a signature this server issued are renewed: a client cannot have an arbitrary
 * object signed by saving a hand-written URL in an image field.
 */
export function renewStoredImageUrl(field, value) {
  if (typeof value !== 'string' || !STORED_IMAGE_FIELD.test(field)) return value
  if (!value.includes('/api/files/object?')) return value
  let url
  try {
    url = new URL(value)
  } catch {
    return value
  }
  const key = url.searchParams.get('key')
  if (
    !key ||
    !isAuthenticObjectSignature(key, url.searchParams.get('exp'), url.searchParams.get('sig'))
  )
    return value
  const { exp, sig } = signObjectAccessParams(key)
  url.searchParams.set('exp', exp)
  url.searchParams.set('sig', sig)
  return url.toString()
}

async function supplierHasPublicCatalog(supplierId) {
  const { rows } = await query(
    `SELECT public_catalog_enabled FROM supplier WHERE id = $1 LIMIT 1`,
    [supplierId]
  )
  if (!rows.length) return false
  // Fail closed, matching public-supplier-catalog.service.js (`= true`).
  return rows[0].public_catalog_enabled === true
}

/** Organisation-level: a follow of any branch covers every branch's images; a block wins. */
async function restaurantHasCatalogAccess(restaurantId, supplierId) {
  return canViewCatalog(restaurantId, supplierId)
}

async function userHasProductImageCatalogAccess(req, supplierId) {
  if (!req.userData) return false
  if (req.userData.role === 'ADMIN') {
    const ownSupplierId = await getSupplierIdForRequest(req)
    if (ownSupplierId && ownSupplierId === supplierId) return true
    const restaurantId = await getRestaurantIdForRequest(req)
    if (!restaurantId) return false
    return restaurantHasCatalogAccess(restaurantId, supplierId)
  }
  if (req.userData.role === 'SUPPLIER') {
    const ownSupplierId = await getSupplierIdForRequest(req)
    return Boolean(ownSupplierId && ownSupplierId === supplierId)
  }
  if (req.userData.role === 'RESTAURANT') {
    const restaurantId = await getRestaurantIdForRequest(req)
    if (!restaurantId) return false
    return restaurantHasCatalogAccess(restaurantId, supplierId)
  }
  return false
}

/**
 * Authorize read access to a stored object key.
 * @param {string} key Normalized uploads/... key
 * @param {import('express').Request} req
 */
export async function verifyObjectAccess(key, req) {
  if (verifySignedObjectAccess(key, req.query?.exp, req.query?.sig)) {
    return true
  }

  const userId = req.userData?.id
  if (userId && key.startsWith(`uploads/${userId}/`)) {
    return true
  }

  const productImageMatch = key.match(/^uploads\/([^/]+)\/products\//)
  if (productImageMatch) {
    const supplierId = productImageMatch[1]
    if (await supplierHasPublicCatalog(supplierId)) {
      return true
    }
    if (await userHasProductImageCatalogAccess(req, supplierId)) {
      return true
    }
  }

  return false
}
