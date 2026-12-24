/**
 * Injects Cloudinary auto-format, auto-quality (eco/good balance), and width resizing
 * to minimize bandwidth and stay well within Cloudinary free tier even at high traffic.
 */
export const optimizeCloudinaryUrl = (url, width = 600) => {
  if (!url || typeof url !== 'string') return url
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url
  if (url.includes('/upload/f_auto')) return url
  return url.replace('/upload/', `/upload/f_auto,q_auto:good,w_${width},c_limit/`)
}
