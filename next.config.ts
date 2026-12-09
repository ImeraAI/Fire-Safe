import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: 'security',
  },
  poweredByHeader: false,
  allowedDevOrigins: ['192.168.1.151', '192.168.1.253'],
};
export default nextConfig;
