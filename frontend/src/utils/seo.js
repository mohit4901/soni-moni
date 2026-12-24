const SITE_NAME = 'Moni Soni Royal Collection'
const BASE_URL = 'https://monisoniroyalcollection.in'
const DEFAULT_IMAGE = `${BASE_URL}/og-image.jpg`

const setMetaTag = (attr, key, content) => {
  if (!content) return
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

const setCanonical = (url) => {
  let link = document.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', url)
}

export const updatePageSEO = ({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  jsonLd = null,
}) => {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Indian Ethnic Suits & Boutique`
  const fullUrl = `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`

  document.title = fullTitle
  setCanonical(fullUrl)
  setMetaTag('name', 'description', description)
  setMetaTag('property', 'og:title', fullTitle)
  setMetaTag('property', 'og:description', description)
  setMetaTag('property', 'og:url', fullUrl)
  setMetaTag('property', 'og:image', image)
  setMetaTag('property', 'og:type', type)
  setMetaTag('name', 'twitter:title', fullTitle)
  setMetaTag('name', 'twitter:description', description)
  setMetaTag('name', 'twitter:image', image)

  // Dynamic page-level JSON-LD (e.g., Product schema)
  const existing = document.getElementById('dynamic-json-ld')
  if (existing) existing.remove()
  if (jsonLd) {
    const script = document.createElement('script')
    script.id = 'dynamic-json-ld'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(jsonLd)
    document.head.appendChild(script)
  }
}
