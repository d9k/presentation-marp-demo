const canonicalUrl = process.env.URL || undefined

/** @type {import('@marp-team/marp-cli').Config} */
const config = {
  allowLocalFiles: true,
  ogImage: (() => {
    if (canonicalUrl) return `${canonicalUrl}/og-image.jpg`
    if (process.env.VERCEL_URL)
      return `https://${process.env.VERCEL_URL}/og-image.jpg`

    return undefined
  })(),
  themeSet: 'themes',
  // themeSet: ['themes/example.css'],
  url: canonicalUrl,
  transition: false,
}

export default config