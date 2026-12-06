/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Dev atrás do Traefik (dev-landing.canalcnh.com.br): libera o HMR vindo do domínio público.
  allowedDevOrigins: process.env.ALLOWED_DEV_ORIGINS ? process.env.ALLOWED_DEV_ORIGINS.split(",") : [],
}

export default nextConfig
