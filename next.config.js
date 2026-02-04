// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     productionBrowserSourceMaps: false,
//     compiler: {
//     sourceMaps: false,
//   },
//   typescript: {
//     ignoreBuildErrors: true,
//   },

//   experimental: {
//     serverActions: true, // valid in Next.js 16
//   },

//   // Replaces old serverComponentsExternalPackages
//   serverExternalPackages: ["mongoose"],

//   images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "img.clerk.com",
//       },
//       {
//         protocol: "https",
//         hostname: "images.clerk.dev",
//       },
//       {
//         protocol: "https",
//         hostname: "uploadthing.com",
//       },
//       {
//         protocol: "https",
//         hostname: "placehold.co",
//       },
//     ],
//   },
// };

// module.exports = nextConfig;




//D:\vamshi krishna\Projects\threads_app\threads_app-master\next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: false,

  typescript: {
    ignoreBuildErrors: true, // TEMP only
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.clerk.com",
      },
      {
        protocol: "https",
        hostname: "images.clerk.dev",
      },
      {
        protocol: "https",
        hostname: "uploadthing.com",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
};

module.exports = nextConfig;
