import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    if (process.env.NODE_ENV !== "development") return [];
    return {
      beforeFiles: [
        { source: "/new-website", destination: "http://127.0.0.1:3001/new-website" },
        { source: "/new-website/:path*", destination: "http://127.0.0.1:3001/new-website/:path*" },
      ],
      afterFiles: [],
      fallback: [
        { source: "/images/:path*", destination: "http://127.0.0.1:3001/new-website/images/:path*" },
      ],
    };
  },
  async redirects() {
    return [
      {
        source: "/papergenerator",
        destination: "/paper-generator",
        statusCode: 301,
      },
      // AA-6100: the Terms link to the cancellation policy used /returnpolicy, which never existed.
      {
        source: "/returnpolicy",
        destination: "/cancellationpolicy",
        statusCode: 301,
      },
      {
        source: "/terms-of-use",
        destination: "/termsofservice",
        statusCode: 301,
      },
      // LR-05 /join/:code and AA-5980 /feedback are not redirects: the IIS proxy rewrites a redirect's host back
      // to attolearn.com and they looped. They're served by src/app/join/[code]/route.ts and
      // src/app/feedback/route.ts, which forward the browser to the portal (src/lib/portal-forward.ts).
    ];
  },
  async headers() {
    const privatePaths = [
      "parent",
      "student",
      "tutor",
      "admin",
      "reseller",
      "school-owner",
      "school-teacher",
      "content-manager",
      "login",
      "signup",
      "signupOld",
      "forgotPassword",
      "resetPassword",
      "choose-module",
      "chooseplan",
      "api",
      "schools",
      "sms",
      "papergenerator/demo",
      "resellers/applicationform",
      "family-and-friends",
      "join",
    ];
    return privatePaths.map((path) => ({
      source: `/${path}/:path*`,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, nosnippet" }],
    }));
  },
};

export default nextConfig;
