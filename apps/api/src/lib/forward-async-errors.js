import { logger } from './logger.js'

const WRAPPED = Symbol('forwardAsyncErrors')

/**
 * Wrap one router layer so a rejected promise from an async handler reaches `next(err)`.
 * Express 4 ignores the promise a handler returns, so without this a throw inside an async
 * handler becomes an unhandled rejection, which ends the Node process and every request on it.
 * @param {{ handle: Function, name?: string }} layer
 */
function wrapLayer(layer) {
  const fn = layer.handle
  // Arity 4 marks an error handler; express skips it for normal requests, so leave it as is.
  if (typeof fn !== 'function' || fn.length > 3 || fn[WRAPPED]) return
  const wrapped = function forwardAsyncErrorsLayer(req, res, next) {
    const result = fn.call(this, req, res, next)
    if (result && typeof result.then === 'function') {
      result.then(undefined, (err) => {
        if (res.headersSent) {
          logger.error('Async handler rejected after the response started', {
            error: err?.message,
            method: req.method,
            url: req.originalUrl?.split('?')[0],
          })
          return
        }
        next(err ?? new Error('Async handler rejected without a reason'))
      })
    }
    return result
  }
  wrapped[WRAPPED] = true
  layer.handle = wrapped
}

/**
 * Walk an express app or router and make every async middleware and route handler forward
 * rejections to the error middleware. Call once, after all routes are mounted.
 * @param {import('express').Express | import('express').Router} appOrRouter
 */
export function forwardAsyncErrors(appOrRouter) {
  const stack = appOrRouter?._router?.stack ?? appOrRouter?.stack ?? []
  for (const layer of stack) {
    if (layer.route) {
      for (const routeLayer of layer.route.stack) wrapLayer(routeLayer)
    } else if (Array.isArray(layer.handle?.stack)) {
      forwardAsyncErrors(layer.handle)
    } else {
      wrapLayer(layer)
    }
  }
}
