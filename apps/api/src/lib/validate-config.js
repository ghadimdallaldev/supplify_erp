import { config } from '../config/env.js'
import { logger } from './logger.js'

const WEAK_SECRETS = new Set([
  'supersecret',
  'dev-session-secret-change-me',
  'changeme',
  'change_me',
  'postgres',
  'minioadmin',
  'replace-with-openssl-rand-hex-32',
])

function isWeakSecret(value) {
  if (!value || typeof value !== 'string') return true
  const normalized = value.trim().toLowerCase()
  if (normalized.length < 32) return true
  return WEAK_SECRETS.has(normalized)
}

const DEFAULT_DEV_SECRETS = new Set([
  'dev-session-secret-change-me',
  'dev-consumer-auth-secret',
  'changeme',
  'change_me',
])

function isDefaultSecret(value) {
  if (!value || typeof value !== 'string') return true
  return DEFAULT_DEV_SECRETS.has(value.trim().toLowerCase())
}

function validateSharedProductionRules(issues) {
  if (isWeakSecret(config.SESSION_SECRET)) {
    issues.push('SESSION_SECRET must be at least 32 characters and not a default value')
  }
  if (isWeakSecret(config.IMPERSONATION_SECRET)) {
    issues.push('IMPERSONATION_SECRET must be at least 32 characters and not a default value')
  }
  if (isWeakSecret(config.ACTIVE_TENANT_SECRET)) {
    issues.push('ACTIVE_TENANT_SECRET must be at least 32 characters and not a default value')
  }
  if (config.ACTIVE_TENANT_SECRET && config.ACTIVE_TENANT_SECRET === config.IMPERSONATION_SECRET) {
    issues.push('ACTIVE_TENANT_SECRET must be distinct from IMPERSONATION_SECRET')
  }
  for (const name of ['IMPERSONATION_SECRET', 'CONSUMER_AUTH_SECRET']) {
    if (config[name] && config[name] === config.SESSION_SECRET) {
      logger.warn(`${name} is the same as SESSION_SECRET; set a separate value`)
    }
  }
  if (!config.KEYCLOAK_CLIENT_SECRET || config.KEYCLOAK_CLIENT_SECRET === 'changeme') {
    issues.push('KEYCLOAK_CLIENT_SECRET must be set to a strong value')
  }
  if (
    config.DATABASE_URL.includes('postgres:postgres@') ||
    config.DATABASE_URL.includes('change_me')
  ) {
    issues.push('DATABASE_URL must not use default credentials')
  }
  if (!config.DATABASE_SSL) {
    issues.push('DATABASE_SSL should be true for hosted environments')
  }
  if (!config.WEB_ORIGINS.length) {
    issues.push(
      'CORS_ORIGIN, WEB_ORIGINS, WEB_ORIGIN, or PUBLIC_FRONTEND_URL must list allowed frontend URL(s)'
    )
  }
  if (config.WEB_ORIGINS.some((o) => o === '*' || o === 'null')) {
    issues.push('WEB_ORIGINS must not contain wildcards')
  }
  if (config.WEB_ORIGINS.every((o) => o.startsWith('http://'))) {
    logger.warn(
      'WEB_ORIGINS uses only http:// — use https:// behind TLS when exposed to the internet'
    )
  }
  if (!config.REDIS_URL && config.APP_ENV === 'dev') {
    logger.warn(
      'REDIS_URL is not set — API caches and Socket.IO use in-process memory only (no cross-replica sharing)'
    )
  }
  if (config.AUTH_EMAIL_OTP_ENABLED && isWeakSecret(config.AUTH_EMAIL_OTP_INTERNAL_SECRET)) {
    issues.push(
      'AUTH_EMAIL_OTP_INTERNAL_SECRET must be at least 32 characters when email OTP is enabled'
    )
  }
  if (config.AUTH_EMAIL_OTP_ENABLED && config.EMAIL_LOG_ONLY && config.APP_ENV !== 'dev') {
    issues.push('EMAIL_LOG_ONLY is not allowed for enabled email OTP outside dev')
  }
  if (config.EMAIL_ENABLED && !config.EMAIL_LOG_ONLY) {
    if (String(config.EMAIL_PROVIDER || '').toLowerCase() === 'resend') {
      const resendHost = String(config.SMTP_HOST || '').toLowerCase() === 'smtp.resend.com'
      if (!config.RESEND_API_KEY && !(resendHost && config.SMTP_PASS)) {
        issues.push(
          'EMAIL_PROVIDER=resend requires RESEND_API_KEY (or SMTP_PASS with SMTP_HOST=smtp.resend.com)'
        )
      }
    } else if (!(config.SMTP_HOST && config.SMTP_PASS)) {
      issues.push('EMAIL_ENABLED=true requires SMTP_HOST+SMTP_PASS or EMAIL_LOG_ONLY=true')
    }
  }
}

/**
 * Hosted dev (APP_ENV=dev but NODE_ENV=production, e.g. a Railway dev image) is internet-reachable.
 * Everything else stays relaxed, but the dangerous defaults are refused: rate limiting must be on and
 * signing secrets must not be empty or the built-in development literals.
 */
function validateHostedDevRules(issues) {
  if (!config.RATE_LIMIT_ENABLED) {
    issues.push('RATE_LIMIT_ENABLED must be true on a hosted dev image (NODE_ENV=production)')
  }
  const secrets = {
    SESSION_SECRET: config.SESSION_SECRET,
    IMPERSONATION_SECRET: config.IMPERSONATION_SECRET,
    ACTIVE_TENANT_SECRET: config.ACTIVE_TENANT_SECRET,
  }
  if (config.CONSUMER_AUTH_SECRET !== undefined)
    secrets.CONSUMER_AUTH_SECRET = config.CONSUMER_AUTH_SECRET
  for (const [name, value] of Object.entries(secrets)) {
    if (isDefaultSecret(value)) {
      issues.push(
        `${name} must be set to a non-default value on a hosted dev image (NODE_ENV=production)`
      )
    }
  }
}

function validateHostedSafetyRules(issues, envLabel) {
  if (config.E2E_SECRET) {
    issues.push(`E2E_SECRET must not be set in ${envLabel}`)
  }
  if (config.ENABLE_DEBUG_ROUTES) {
    issues.push(`ENABLE_DEBUG_ROUTES must be false in ${envLabel}`)
  }
  if (config.ENABLE_SEED_ROUTES) {
    issues.push(`ENABLE_SEED_ROUTES must be false in ${envLabel}`)
  }
  if (config.ALLOW_DB_RESET) {
    issues.push(`ALLOW_DB_RESET must be false in ${envLabel}`)
  }
}

function validatePreprodRules(issues) {
  validateHostedSafetyRules(issues, 'preprod')
  validateOauthCallbackBase(issues, 'preprod')
  if (!config.REDIS_URL) {
    issues.push('REDIS_URL must be set in preprod')
  }
  if (config.PAYMENTS_MODE === 'mock') {
    issues.push('PAYMENTS_MODE=mock is not allowed in preprod (use test)')
  }
  if (config.PAYMENTS_MODE === 'live') {
    issues.push('PAYMENTS_MODE=live is not allowed in preprod (use test)')
  }
  if (config.SEED_DEMO_DATA) {
    logger.warn('SEED_DEMO_DATA=true in preprod — use only for intentional demo resets')
  }
}

function validateOauthCallbackBase(issues, envLabel) {
  // Without an explicit base the callback origin depends on forwarded headers / the request host.
  if (!String(config.OAUTH_CALLBACK_BASE_URL || '').trim()) {
    issues.push(
      `OAUTH_CALLBACK_BASE_URL must be set in ${envLabel} (web origin that serves /auth/callback)`
    )
  }
}

function validateProdRules(issues) {
  validateHostedSafetyRules(issues, 'production')
  validateOauthCallbackBase(issues, 'production')
  if (config.ALLOW_AUTO_SUPER_ADMIN) {
    issues.push('ALLOW_AUTO_SUPER_ADMIN must be false in production')
  }
  if (!config.REDIS_URL) {
    issues.push('REDIS_URL must be set in production')
  }

  if (config.PAYMENTS_MODE === 'mock') {
    issues.push('PAYMENTS_MODE=mock is not allowed in production')
  }
  if (config.PAYMENTS_MODE === 'live' && config.BILLING_GATEWAY === 'stub') {
    issues.push(
      'BILLING_GATEWAY=stub is not allowed with PAYMENTS_MODE=live — set BILLING_GATEWAY=manual for pilot or register a live PSP'
    )
  }
  if (config.PAYMENTS_MODE === 'live' && !config.BILLING_GATEWAY_EXPLICIT) {
    issues.push(
      'BILLING_GATEWAY must be set explicitly with PAYMENTS_MODE=live (no silent default to manual) — set it to a registered PSP (e.g. stripe) or manual (admin-confirmed payments only)'
    )
  }
  if (config.STORAGE_DRIVER === 'local') {
    issues.push(
      'STORAGE_DRIVER=local is not allowed in production — use s3-compatible external storage'
    )
  }
  if (!config.COOKIE_SECURE) {
    issues.push('COOKIE_SECURE must be true in production')
  }
  if (!config.RATE_LIMIT_ENABLED) {
    issues.push('RATE_LIMIT_ENABLED must be true in production')
  }
  if (config.ENABLE_SWAGGER) {
    logger.warn('ENABLE_SWAGGER=true in production — protect or disable publicly')
  }
  if (config.SEED_DEMO_DATA) {
    issues.push('SEED_DEMO_DATA must be false in production')
  }
  if (config.PAYMENTS_MODE === 'live' && !config.PAYMENTS_WEBHOOK_SECRET) {
    logger.warn('PAYMENTS_MODE=live without PAYMENTS_WEBHOOK_SECRET — configure before going live')
  }
}

/**
 * Fail fast when hosted env (preprod/prod) or NODE_ENV=production uses unsafe settings.
 * APP_ENV=dev is skipped (Railway dev images still use NODE_ENV=production from Docker).
 */
export function validateProductionConfig() {
  if (config.APP_ENV === 'dev') {
    if (config.NODE_ENV === 'production') {
      const devIssues = []
      validateHostedDevRules(devIssues)
      if (devIssues.length > 0) {
        for (const issue of devIssues) {
          logger.error('Deployment configuration error', { issue, appEnv: config.APP_ENV })
        }
        throw new Error(`Invalid configuration for dev:\n- ${[...new Set(devIssues)].join('\n- ')}`)
      }
    }
    return
  }

  const hosted = config.APP_ENV === 'preprod' || config.APP_ENV === 'prod'
  if (config.NODE_ENV !== 'production' && !hosted) return

  const issues = []
  if (config.ACTIVE_TENANT_SECRET_IS_FALLBACK && config.NODE_ENV !== 'production') {
    logger.warn('ACTIVE_TENANT_SECRET is not set; using the non-production compatibility fallback')
  }
  validateSharedProductionRules(issues)

  if (config.E2E_SECRET && config.APP_ENV !== 'dev') {
    issues.push('E2E_SECRET must only be set in dev')
  }

  if (config.STORAGE_DRIVER === 's3') {
    if (
      config.STORAGE_ACCESS_KEY_ID === 'minioadmin' ||
      config.STORAGE_SECRET_ACCESS_KEY === 'minioadmin' ||
      WEAK_SECRETS.has(String(config.STORAGE_ACCESS_KEY_ID || '').toLowerCase())
    ) {
      issues.push('STORAGE_ACCESS_KEY_ID / STORAGE_SECRET_ACCESS_KEY must not use defaults')
    }
  }
  if (config.STORAGE_PUBLIC_READ === true || config.STORAGE_PUBLIC_READ === 'true') {
    issues.push('STORAGE_PUBLIC_READ must be false; public object reads are disabled')
  }

  if (config.MALWARE_SCAN_BYPASS === true) {
    issues.push('MALWARE_SCAN_BYPASS must be false in hosted production')
  }
  if (config.MALWARE_SCAN_HOST !== undefined && !String(config.MALWARE_SCAN_HOST || '').trim()) {
    issues.push('MALWARE_SCAN_HOST is required in hosted production')
  }
  if (
    config.MALWARE_SCAN_PORT !== undefined &&
    (!Number.isInteger(config.MALWARE_SCAN_PORT) || config.MALWARE_SCAN_PORT < 1)
  ) {
    issues.push('MALWARE_SCAN_PORT must be a valid port')
  }
  if (
    config.IMPORT_ZIP_MAX_BYTES !== undefined &&
    config.IMPORT_ZIP_MAX_BYTES > 100 * 1024 * 1024
  ) {
    issues.push('IMPORT_ZIP_MAX_BYTES must not exceed 100 MiB')
  }

  if (config.APP_ENV === 'preprod') {
    validatePreprodRules(issues)
  }
  if (config.APP_ENV === 'prod') {
    validateProdRules(issues)
  }

  if (issues.length > 0) {
    for (const issue of issues) {
      logger.error('Deployment configuration error', { issue, appEnv: config.APP_ENV })
    }
    throw new Error(
      `Invalid configuration for ${config.APP_ENV}:\n- ${[...new Set(issues)].join('\n- ')}`
    )
  }
}
