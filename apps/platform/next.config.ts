import type { NextConfig } from "next";

const config: NextConfig = {
  // Workspace packages are consumed as TypeScript source.
  transpilePackages: [
    "@muhand-os/control-plane",
    "@muhand-os/workspace-runtime",
    "@muhand-os/kernel",
    "@muhand-os/policy",
    "@muhand-os/ai",
    "@muhand-os/module-sdk",
    "@muhand-os/ui",
  ],
  output: "standalone",
  poweredByHeader: false,
};

export default config;
