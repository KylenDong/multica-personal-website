import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Local placeholders only today. When real photos move to a CDN/OSS
    // bucket, add the host here or next/image will throw on remote srcs:
    // remotePatterns: [{ protocol: "https", hostname: "cdn.example.com" }],
  },
}

export default nextConfig
