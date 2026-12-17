import { unstable_cache, revalidateTag } from 'next/cache'
import prisma from '@/lib/prisma'

// Cached, read-only view of the database for the public site. Each query result is kept for up to
// 10 minutes and shared by every visitor, so most page views never wait on a database round trip.
// Any successful admin write purges the cache at once (lib/admin-api.js calls purgeSiteContent), so
// changes made in /admin still show on the next page load. Admin pages keep using `prisma` directly.
//
// Usage: `db.post.findMany({ ... })` exactly like `prisma.post.findMany`, reads only.

export const CONTENT_TAG = 'gp-site-content'
const READS = new Set(['findMany', 'findUnique', 'findFirst', 'count'])

// The cache stores JSON, which turns Date values into strings. Turn the known date fields back.
const DATE_KEYS = new Set(['createdAt', 'updatedAt', 'publishedAt', 'startsAt', 'endsAt'])
function revive(value) {
  if (Array.isArray(value)) return value.map(revive)
  if (value && typeof value === 'object') {
    for (const key of Object.keys(value)) {
      const v = value[key]
      if (DATE_KEYS.has(key) && typeof v === 'string') value[key] = new Date(v)
      else if (v && typeof v === 'object') value[key] = revive(v)
    }
  }
  return value
}

export const db = new Proxy(
  {},
  {
    get(_, model) {
      return new Proxy(
        {},
        {
          get(__, method) {
            if (!READS.has(method)) throw new Error(`db.${String(model)}.${String(method)} is not allowed: db is read-only`)
            return async (args = {}) => {
              const key = `${String(model)}.${String(method)}:${JSON.stringify(args)}`
              const run = unstable_cache(() => prisma[model][method](args), ['gp-db', key], {
                revalidate: 600,
                tags: [CONTENT_TAG],
              })
              return revive(await run())
            }
          },
        },
      )
    },
  },
)

// Expire every cached public read right away. Safe to call from Route Handlers.
export function purgeSiteContent() {
  try {
    revalidateTag(CONTENT_TAG, { expire: 0 })
  } catch (error) {
    console.error('[db-cache] purge failed:', error?.name ?? 'unknown')
  }
}
