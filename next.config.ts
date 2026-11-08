import type { NextConfig } from "next";

/**
 * Security headers sent with every response.
 * (A strict Content-Security-Policy is intentionally left out: Next.js inline
 * scripts need nonces, and the page embeds a font stylesheet from Google.)
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Do not advertise the framework in the X-Powered-By header
  poweredByHeader: false,
  // The MongoDB driver must run as a normal Node module, not be bundled
  serverExternalPackages: ["mongodb"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
