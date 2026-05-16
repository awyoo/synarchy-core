import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@synarchy/types", "@synarchy/sdk"],
};

export default config;
