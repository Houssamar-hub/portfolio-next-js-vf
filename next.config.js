// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Désactiver le traitement CSS
  webpack: (config, { isServer }) => {
    // Ignorer les fichiers de configuration CSS
    config.resolve.alias = {
      ...config.resolve.alias,
      'postcss.config': false,
    };
    return config;
  },
}

module.exports = nextConfig