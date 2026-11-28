/**
 * 资讯数据来源配置
 *
 * newsMode = 'mock'   使用本地示例数据（data/articles.js），不联网
 * newsMode = 'remote' 使用 GitHub 定时抓取生成的 JSON
 *
 * 配好 GitHub 仓库后，把 newsUrl 换成你的地址，形如：
 *   https://cdn.jsdelivr.net/gh/你的用户名/你的仓库名@main/feeds/articles.json
 * 或者
 *   https://raw.githubusercontent.com/你的用户名/你的仓库名/main/feeds/articles.json
 *
 * cacheMinutes：多久重新拉一次（分钟），避免每次进页面都请求
 */
module.exports = {
  newsMode: 'remote',
  newsUrl: 'https://cdn.jsdelivr.net/gh/Riepur/study-cockpit@main/feeds/articles.json',
  cacheMinutes: 30
}
