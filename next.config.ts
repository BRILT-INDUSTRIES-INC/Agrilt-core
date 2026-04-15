import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "adnrjvxrisjxmbwxvdjw.supabase.co",
      },
    ],
  },
};

export default nextConfig;
