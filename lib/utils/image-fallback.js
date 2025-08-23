// Create this utility function: lib/utils/image-fallback.js

export function getImageWithFallback(imageUrl, fallback = '/images/placeholder.jpg') {
  if (!imageUrl) return fallback;
  
  // Check if it's a valid URL
  try {
    new URL(imageUrl);
    return imageUrl;
  } catch {
    // If not a valid URL, assume it's a path
    return imageUrl.startsWith('/') ? imageUrl : `/${imageUrl}`;
  }
}

// Usage in your components:
import Image from 'next/image';
import { getImageWithFallback } from '@/lib/utils/image-fallback';

// Instead of:
// <Image src="/placeholder.png" ... />

// Use:
<Image 
  src={getImageWithFallback(product.image_url)} 
  alt={product.name}
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  className="object-cover"
  onError={(e) => {
    e.target.src = '/images/placeholder.jpg';
  }}
/>

// Create a simple placeholder by adding this to your public/images/placeholder.jpg
// Or use a data URL as fallback:
const PLACEHOLDER_IMAGE = "data:image/svg+xml,%3Csvg width='400' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='14'%3ENo Image%3C/text%3E%3C/svg%3E";