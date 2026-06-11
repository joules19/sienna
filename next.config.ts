import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.simpleicons.org',
        // SVG icons — safe static CDN, no user content
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'techpros.co.uk',
      },
      {
        protocol: 'http',
        hostname: 'techpros.co.uk',
      },
      {
        protocol: 'https',
        hostname: 'www.google.com',
      },
      {
        protocol: 'http',
        hostname: 'www.google.com',
      },
      {
        protocol: 'https',
        hostname: 'mediadevil.com',
      },
      {
        protocol: 'http',
        hostname: 'mediadevil.com',
      },
      {
        protocol: 'https',
        hostname: 'i.ebayimg.com',
      },
      {
        protocol: 'http',
        hostname: 'i.ebayimg.com',
      },
      {
        protocol: 'https',
        hostname: 'www.ebay.co.uk',
      },
      {
        protocol: 'http',
        hostname: 'www.ebay.co.uk',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },


    ],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
