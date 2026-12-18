/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_API_URL:
      process.env.NEXT_PUBLIC_API_URL || process.env.REACT_APP_API_URL || "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
