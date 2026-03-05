/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [{
                protocol: 'https',
                hostname: '**',
            },
            {
                protocol: 'http',
                hostname: '**',
            },
        ],
        unoptimized: process.env.NODE_ENV === 'development',
        formats: ['image/avif', 'image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    },
    experimental: {
        scrollRestoration: true,
    },
    swcMinify: true,
    compress: true,
    poweredByHeader: false,
    reactStrictMode: true,
}

module.exports = nextConfig