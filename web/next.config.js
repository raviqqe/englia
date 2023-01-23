/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
};

const withPwa = require("next-pwa")({
  dest: "public",
});

module.exports = withPwa(nextConfig);
