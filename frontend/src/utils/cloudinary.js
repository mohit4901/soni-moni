/**
 * Injects Cloudinary auto-format, auto-quality, and width resizing transformations
 * so mobile and desktop browsers download lightweight WebP/AVIF instead of raw originals.
 */
export const optimizeCloudinaryUrl = (url, width = 600) => {
  if (!url || typeof url !== 'string') return url
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url
  if (url.includes('/upload/f_auto')) return url
  return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width},c_limit/`)
}
