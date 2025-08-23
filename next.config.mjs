// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { hostname: 'hushyrushy.com' },
      { hostname: 'images.unsplash.com' },
      { hostname: 'img.freepik.com' },
      { hostname: 'cdn.create.vista.com' },
      { hostname: 'minio.production.cloudplatform.tech' },
      { hostname: 'media.istockphoto.com' },
      { hostname: 'gcubdiaundobuqogmpge.supabase.co' },
    ],
  },
};
export default nextConfig;