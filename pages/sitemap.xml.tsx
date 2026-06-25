import { GetServerSideProps } from 'next'
import {
  allBlogs,
  allDocs,
  allGuides,
  allCommunities,
  allReleases,
  allHackathons,
} from 'contentlayer/generated'

const SITE_URL = 'https://unikraft.org'

function generateSiteMap(urls: string[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url}</loc>
  </url>`
  )
  .join('\n')}
</urlset>`
}

// This component is never rendered — the response is written in getServerSideProps
export default function Sitemap() {
  return null
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const staticPages = [
    '',
    '/blog',
    '/docs',
    '/guides',
    '/community',
    '/releases',
    '/hackathons',
    '/search',
  ]

  const contentPages = [
    ...allBlogs.map((p) => p.slug),
    ...allDocs.map((p) => p.slug),
    ...allGuides.map((p) => p.slug),
    ...allCommunities.map((p) => p.slug),
    ...allReleases.map((p) => p.frontMatter.slug as string),
    ...allHackathons.map((p) => p.slug),
  ]

  const allUrls = [...staticPages, ...contentPages].map(
    (path) => `${SITE_URL}${path}`
  )

  const sitemap = generateSiteMap(allUrls)

  res.setHeader('Content-Type', 'application/xml')
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=86400, stale-while-revalidate'
  )
  res.write(sitemap)
  res.end()

  return { props: {} }
}
