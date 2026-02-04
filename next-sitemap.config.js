/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.SITE_URL || 'https://trendly-ai-paged-demo.example.com',
    generateRobotsTxt: true,
    output: 'export',
}
