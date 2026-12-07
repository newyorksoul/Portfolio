/** @type {import('next').NextConfig} */
const nextConfig = {
  // A package-lock.json in the home folder would otherwise be taken as the workspace root.
  turbopack: { root: import.meta.dirname },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
