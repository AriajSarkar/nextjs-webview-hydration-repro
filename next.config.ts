import type { NextConfig } from "next";

// Simulates a Tauri v2 Android dev environment where
// TAURI_DEV_HOST is set to the machine's LAN IP
const internalHost = process.env.TAURI_DEV_HOST || "localhost";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Required so the Android WebView can load assets from the dev server
  assetPrefix: `http://${internalHost}:3000`,
};

export default nextConfig;
