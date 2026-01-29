/** @type {import('next-sitemap').IConfig} */

const domains = [];
const otherDomains = domains.filter((it) => it !== process.env.SITE_URL);
const alternateRefs = otherDomains.map((dm) => ({
  href: dm,
  hreflang: "x-default",
}));

module.exports = {
  siteUrl: process.env.SITE_URL,
  generateRobotsTxt: true, // (optional)
  changefreq: "weekly",
  // ...other options,
  exclude: ["/manage", "/blogs"],
  transform: async (config, path) => {
    if (
      path === "/become-reseller" ||
      path === "/contact-us" ||
      path === "/faqs"
    ) {
      return {
        loc: path,
        changefreq: "daily",
        priority: 0.9,
        lastmode: new Date().toISOString(),
        alternateRefs,
      };
    } else if (path === "/") {
      return {
        loc: path,
        changefreq: "daily",
        priority: 1,
        lastmode: new Date().toISOString(),
        alternateRefs,
      };
    } else {
      return {
        loc: path,
        changefreq: config.changefreq,
        priority: config.priority,
        lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
        alternateRefs: config.alternateRefs ?? [],
      };
    }
  },
  additionalPaths: async (config) => {
    const result = [];
    result.push({
      loc: "/manage/login",
      priority: 1,
      changefreq: "weekly",
      lastmode: new Date().toISOString(),
      alternateRefs,
    });
    return result;
  },
};
