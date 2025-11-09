/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // ✅ Tự động export ra static HTML (thay cho npx next export)
  images: { unoptimized: true },
};

module.exports = nextConfig;
