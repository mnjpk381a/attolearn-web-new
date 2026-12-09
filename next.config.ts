import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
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
      // LR-05 (AA-5926): a personal invitation link shared with the website address keeps its code and opens
      // the portal invitation page (AA-5168), which checks it. Temporary, so the portal stays the owner.
      {
        source: "/join/:code",
        destination: "https://al.attolearn.com/join/:code",
        permanent: false,
      },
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
