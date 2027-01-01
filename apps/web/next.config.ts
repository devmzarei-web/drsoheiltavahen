import type { NextConfig } from "next";

const cmsUrl = process.env.NEXT_PUBLIC_CMS_URL || "http://localhost:3011";
const cleanCmsUrl = cmsUrl.replace(/\/$/, "");

type RemotePattern = NonNullable<
  NonNullable<NextConfig["images"]>["remotePatterns"]
>[number];

const remotePatterns: RemotePattern[] = [
  {
    protocol: "http",
    hostname: "localhost",
    port: "3011",
    pathname: "/**",
  },
  {
    protocol: "https",
    hostname: "cms.drsoheiltavahen.ir",
    pathname: "/**",
  },
];

try {
  const parsedCmsUrl = new URL(cleanCmsUrl);
  const protocol = parsedCmsUrl.protocol.replace(":", "");
  if (protocol === "http" || protocol === "https") {
    const exists = remotePatterns.some(
      (pattern) =>
        pattern.hostname === parsedCmsUrl.hostname &&
        pattern.protocol === protocol &&
        (pattern.port || "") === (parsedCmsUrl.port || ""),
    );

    if (!exists) {
      remotePatterns.push({
        protocol,
        hostname: parsedCmsUrl.hostname,
        ...(parsedCmsUrl.port ? { port: parsedCmsUrl.port } : {}),
        pathname: "/**",
      });
    }
  }
} catch {
  // Ignore invalid URL and keep default remote patterns
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns,
  },
  // Permanent HTTP 308 redirects for legacy treatment category routes
  async redirects() {
    return [
      {
        source: "/specialty-treatments",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/general-treatments",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/appointment",
        destination: "/contact",
        permanent: false,
      },
    ];
  },
  // Handles server-side reverse proxying. Changes .txt to .mp4 to hide media from IDM
  async rewrites() {
    return [
      {
        source: "/assets/previews/:filename.txt",
        destination: `${cleanCmsUrl}/api/media/file/:filename.mp4`,
      },
    ];
  },
};

export default nextConfig;
