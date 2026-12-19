import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: [
          "/*/dashboard",
          "/*/sell",
          "/*/saved",
          "/*/alerts",
          "/*/my-inquiries",
          "/*/profile",
          "/*/onboarding",
          "/*/auth",
        ],
      },
    ],
    sitemap: "https://savkargoatfarm.in/sitemap.xml",
  };
}
