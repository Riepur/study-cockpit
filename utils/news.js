/**
 * 资讯数据服务
 * 统一出口：页面不关心数据来自 mock 还是远端。
 * - mock  ：直接返回 data/articles.js
 * - remote：wx.request 拉 GitHub 上的 articles.json，本地缓存 cacheMinutes 分钟
 */
const config = require('./config')
const localArticles = require('../data/articles')

const CACHE_KEY = 'newsCache'

function readCache() {
  try {
    const cache = wx.getStorageSync(CACHE_KEY)
    if (cache && Array.isArray(cache.list) && cache.list.length) return cache
  } catch (e) {
    // ignore
  }
  return null
}

function writeCache(list) {
  try {
    wx.setStorageSync(CACHE_KEY, { list: list, fetchedAt: Date.now() })
  } catch (e) {
    // ignore
  }
}

/** 同步取当前可用的列表：远端缓存优先，否则回落到本地示例 */
function getCachedArticles() {
  if (config.newsMode !== 'remote' || !config.newsUrl) return localArticles
  const cache = readCache()
  return cache ? cache.list : localArticles
}

function isRemote() {
  return config.newsMode === 'remote' && !!config.newsUrl
}

/**
 * 异步取资讯列表
 * callback(list, meta) meta.from: 'local' | 'cache' | 'remote' | 'fallback'
 */
function getArticles(callback) {
  if (!isRemote()) {
    callback(localArticles, { from: 'local' })
    return
  }

  const cache = readCache()
  const fresh =
    cache && Date.now() - cache.fetchedAt < config.cacheMinutes * 60 * 1000
  if (fresh) {
    callback(cache.list, { from: 'cache' })
    return
  }

  wx.request({
    url: config.newsUrl,
    method: 'GET',
    timeout: 8000,
    success(res) {
      if (res.statusCode === 200 && Array.isArray(res.data) && res.data.length) {
        writeCache(res.data)
        callback(res.data, { from: 'remote' })
      } else {
        callback(cache ? cache.list : localArticles, { from: 'fallback' })
      }
    },
    fail() {
      callback(cache ? cache.list : localArticles, { from: 'fallback' })
    }
  })
}

function findById(id) {
  const list = getCachedArticles()
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) return list[i]
  }
  return null
}

module.exports = {
  getArticles: getArticles,
  getCachedArticles: getCachedArticles,
  findById: findById,
  isRemote: isRemote
}
