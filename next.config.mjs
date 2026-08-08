/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export a fully static site (HTML/CSS/JS) into ./out
  // Works on ANY Hostinger plan (shared, Business, VPS) — just upload ./out
  output: "export",
  // next/image cannot use the optimization server in a static export
  images: { unoptimized: true },
  // Emit /about/index.html instead of /about.html — friendlier for Apache/Hostinger
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
