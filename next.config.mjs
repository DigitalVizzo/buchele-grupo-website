/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  // basePath só em produção (GitHub Pages): digitalvizzo.github.io/buchele-grupo-website
  basePath: isProd ? "/buchele-grupo-website" : "",
  images: {
    unoptimized: true, // obrigatório para static export
  },
};

export default nextConfig;
