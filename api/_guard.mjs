// Best-effort rate limiter for the demo API.
// NOTE: Vercel functions can run in several instances, and each instance has its own memory,
// so this limit is per instance, not global. The real money cap is the Groq spending limit
// in the Groq console. This file only stops casual hammering.

const buckets = new Map()

export function clientIp(req) {
  const xff = req.headers && req.headers['x-forwarded-for']
  const first = typeof xff === 'string' ? xff.split(',')[0].trim() : ''
  return first || (req.socket && req.socket.remoteAddress) || 'unknown'
}

// Allow at most `max` hits per `windowMs` for this key.
// Returns { ok: true } or { ok: false, retryAfter: seconds }.
export function rateLimit(key, max, windowMs, now = Date.now()) {
  const cutoff = now - windowMs
  const hits = (buckets.get(key) ?? []).filter((t) => t > cutoff)

  if (hits.length >= max) {
    buckets.set(key, hits)
    const retryAfter = Math.max(1, Math.ceil((hits[0] + windowMs - now) / 1000))
    return { ok: false, retryAfter }
  }

  hits.push(now)
  buckets.set(key, hits)

  // keep memory small
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (v.every((t) => t <= cutoff)) buckets.delete(k)
    }
  }
  return { ok: true }
}

// test helper
export function _resetRateLimits() {
  buckets.clear()
}