/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/Hero%20Landing.html', destination: '/', permanent: true },
      { source: '/Product%20Showcase.html', destination: '/products', permanent: true },
      { source: '/For%20Brands.html', destination: '/for-brands', permanent: true },
      { source: '/Marketing%20Services.html', destination: '/marketing', permanent: true },
      { source: '/About.html', destination: '/about', permanent: true },
      { source: '/Contact.html', destination: '/contact', permanent: true },
    ];
  },
};

export default nextConfig;
