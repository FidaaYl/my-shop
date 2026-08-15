// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // ✅ OPTION 1: Allow any external image (less secure but more flexible)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // This allows ALL HTTPS hostnames
      },
      {
        protocol: 'http',
        hostname: '**', // This allows ALL HTTP hostnames
      }
    ],
    
    // ✅ OPTION 2: If you prefer specific domains (more secure), use this instead:
    // remotePatterns: [
    //   {
    //     protocol: 'https',
    //     hostname: 'mms-images.out.customink.com',
    //   },
    //   {
    //     protocol: 'https',
    //     hostname: 'images.unsplash.com',
    //   },
    //   {
    //     protocol: 'https',
    //     hostname: 'via.placeholder.com',
    //   },
    //   {
    //     protocol: 'https',
    //     hostname: 'picsum.photos',
    //   },
    //   {
    //     protocol: 'https',
    //     hostname: 'cdn.shopify.com',
    //   },
    //   {
    //     protocol: 'https',
    //     hostname: 'example.com',
    //   }
    // ],
    
    // ✅ Handle broken images gracefully
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  
  // ✅ Other useful Next.js configurations
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', '*.vercel.app'],
    }
  },
  
  // ✅ Handle potential build issues
  typescript: {
    ignoreBuildErrors: false,
  },
  
  eslint: {
    ignoreDuringBuilds: false,
  }
}

export default nextConfig;