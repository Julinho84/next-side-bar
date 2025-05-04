/**
 * Custom image loader that handles images from the public directory
 */

export default function imageLoader({ src, width, quality,parameter }) {
    const path = src.startsWith('/') ? String(src).slice(1) : String(src);
    // For local development or production build
    return `/${path}${width ? `?w=${width}` : ''}${
      quality ? `&q=${quality}` : ''
    }`
  }