/** @type {import('next').NextConfig} */

const withFonts = require("next-fonts");

module.exports = withFonts({
  enableSvg: true,
  webpack(config, options) {
    return config;
  },
});

const nextConfig = {
  reactStrictMode: false,
  i18n: {
    locales: [
      "default",

      // English variants
      "en-ee",
      "en-ie",
      "en-dk",
      "en-lu",
      "en-nl",
      "en-lv",
      "en-mt",
      "en-lt",

       // Native variants
       "da-dk", // Danish
       "et-ee", // Estonian
       "en-gb", // Irish Gaelic
       "ga-ie", // Luxembourgish French
       "lb-lu", // Luxembourgish
       "en-ng", // Nigerian
       "nl-nl", // Dutch
       "lv-lv", // Latvian
       "lt-lt", // Lithuanian
       "mt-mt", // Maltese
    ],
    defaultLocale: "default",
    localeDetection: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*",
      },
    ],
  },
  webpack(config) {
    const fileLoaderRule = config.module.rules.find((rule) =>
      rule.test?.test?.(".svg")
    );

    config.module.rules.push(
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/, // *.svg?url
      },
      {
        test: /\.svg$/i,
        issuer: /\.[jt]sx?$/,

        resourceQuery: { not: /url/ },
        use: ["@svgr/webpack"],
      }
    );

    fileLoaderRule.exclude = /\.svg$/i;

    return config;
  },
};

module.exports = nextConfig;
