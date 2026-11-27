import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cbkdglqdlhvasuryxgtq.supabase.co', // Разрешаем Supabase
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'ik.imagekit.io', // Разрешаем ImageKit
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Попытка перебить запрет индексации от Layero:
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'index, follow',
          },
        ],
      },
    ];
  },
};

export default nextConfig;