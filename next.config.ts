// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   reactCompiler: true,
// };

// export default nextConfig;
// import type { NextConfig } from "next";
// import path from "path";

// const nextConfig: NextConfig = {
//   // reactCompiler: true,
//   turbopack: {
//     root: path.resolve(__dirname),
//   },
// };

// export default nextConfig;
import type { NextConfig } from "next";

const nextConfig: NextConfig = {


  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },
};

export default nextConfig;