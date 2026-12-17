import prisma from '@/lib/prisma'

// Latest videos from the Greater Place YouTube channel and Instagram account, for /gallery.
// Both are fetched on the server and cached for an hour, so visitors never wait on YouTube or Instagram.
//
// YouTube: set YOUTUBE_CHANNEL_ID (starts with "UC"; YouTube Studio > Settings > Channel > Advanced
// settings). Uses the channel's public RSS feed: no API key, no quota.
// Instagram: set INSTAGRAM_ACCESS_TOKEN (a long-lived token from the Instagram API with Instagram Login,
// for a Business or Creator account). /api/cron/instagram-refresh renews it weekly and stores the new
// one in SiteSetting, so it never expires.

const HOUR = 3600

function decode(s = '') {
  return s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
}

export async function getYouTubeVideos(limit = 12) {
  const channel = process.env.YOUTUBE_CHANNEL_ID?.trim()
  if (!channel || !/^UC[A-Za-z0-9_-]{22}$/.test(channel)) return []
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`, { next: { revalidate: HOUR, tags: ['youtube'] } })
    if (!res.ok) return []
    const xml = await res.text()
    const entries = xml.split('<entry>').slice(1, limit + 1)
    return entries
      .map((e) => {
        const id = e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]
        const title = decode(e.match(/<title>([^<]*)<\/title>/)?.[1] ?? '')
        const published = e.match(/<published>([^<]+)<\/published>/)?.[1] ?? null
        const link = e.match(/<link rel="alternate" href="([^"]+)"/)?.[1] ?? ''
        if (!id) return null
        return {
          id: `yt-${id}`,
          kind: 'youtube',
          youtubeId: id,
          title,
          published,
          isShort: link.includes('/shorts/'),
          poster: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        }
      })
      .filter(Boolean)
  } catch {
    return []
  }
}

export async function getInstagramToken() {
  try {
    const row = await prisma.siteSetting.findUnique({ where: { key: 'instagram_token' } })
    if (row?.value) return row.value
  } catch {}
  return process.env.INSTAGRAM_ACCESS_TOKEN?.trim() || null
}

export async function getInstagramPosts(limit = 12) {
  const token = await getInstagramToken()
  if (!token) return []
  try {
    const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp'
    const res = await fetch(`https://graph.instagram.com/me/media?fields=${fields}&limit=${limit}&access_token=${encodeURIComponent(token)}`, {
      next: { revalidate: HOUR, tags: ['instagram'] },
    })
    if (!res.ok) return []
    const json = await res.json()
    return (json.data ?? [])
      .map((p) => ({
        id: `ig-${p.id}`,
        kind: 'instagram',
        isVideo: p.media_type === 'VIDEO',
        title: (p.caption ?? '').split('\n')[0].slice(0, 120) || 'Instagram post',
        poster: p.media_type === 'VIDEO' ? p.thumbnail_url : p.media_url,
        permalink: p.permalink,
        published: p.timestamp,
      }))
      .filter((p) => p.poster && p.permalink)
  } catch {
    return []
  }
}
