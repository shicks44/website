/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  images: {
    deviceSizes: [384, 480, 640, 750, 828, 1080, 1280, 1536, 1920, 2560],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 320],
  },
}

export default nextConfig
