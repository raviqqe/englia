/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://" + require("./src/configuration.json").domain,
  generateRobotsTxt: true,
};
