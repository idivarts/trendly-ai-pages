/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.SITE_URL || 'https://www.trendly.now',
    generateRobotsTxt: true,
    output: 'export',
}
