/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    domains: ['zxarxcykxdypbaevbfvc.supabase.co'], // Autorise l'affichage des images Supabase
  },
}

module.exports = nextConfig
