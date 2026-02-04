import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  // Optionally, add other Next.js global configuration here
  reactStrictMode: true,
};

const withMDX = createMDX({
  // Optionally, add MDX options here, such as remarkPlugins, rehypePlugins...
});

// Wrap Next.js config with MDX config
export default withMDX(nextConfig);

