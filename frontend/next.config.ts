import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [new URL('https://images.unsplash.com/photo-1621905252507-b35492cc74b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b3JrZXJzJTIwY29uc3RydWN0aW9uJTIwZWxlY3RyaWNpYW4lMjBwbHVtYmVyfGVufDF8fHx8MTc1NTIyNjMxNHww&ixlib=rb-4.1.0&q=80&w=1080')],
  },
};

export default nextConfig;
