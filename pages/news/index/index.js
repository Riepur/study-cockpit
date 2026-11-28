const store = require('../../../utils/store')
const news = require('../../../utils/news')

const CATEGORIES = ['全部', '模型', '产品', '开源', '研究', '行业']

Page({
  data: {
    categories: CATEGORIES,
    activeCat: '全部',
    onlySaved: false,
    totalCount: 0,
    unreadCount: 0,
    savedCount: 0,
    list: []
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
    this.reload()
  },

  reload() {
    const self = this
    news.getArticles(function (list) {
      self.articles = list
      self.applyFilter()
    })
  },

  applyFilter() {
    const activeCat = this.data.activeCat
    const onlySaved = this.data.onlySaved
    const savedState = store.getArticleState()
    const source = this.articles || []

    let unreadCount = 0
    let savedCount = 0
    source.forEach(function (a) {
      if (savedState.read.indexOf(a.id) === -1) unreadCount++
      if (savedState.saved.indexOf(a.id) >= 0) savedCount++
    })

    const list = source
      .filter(function (a) {
        if (activeCat !== '全部' && a.category !== activeCat) return false
        if (onlySaved && savedState.saved.indexOf(a.id) === -1) return false
        return true
      })
      .map(function (a) {
        return {
          id: a.id,
          title: a.title,
          summary: a.summary,
          source: a.source,
          category: a.category,
          publishedAt: a.publishedAt,
          saved: savedState.saved.indexOf(a.id) >= 0,
          read: savedState.read.indexOf(a.id) >= 0
        }
      })

    this.setData({
      list: list,
      totalCount: source.length,
      unreadCount: unreadCount,
      savedCount: savedCount
    })
  },

  pickCat(e) {
    this.setData({ activeCat: e.currentTarget.dataset.cat })
    this.applyFilter()
  },

  toggleSavedFilter() {
    this.setData({ onlySaved: !this.data.onlySaved })
    this.applyFilter()
  },

  openArticle(e) {
    wx.navigateTo({ url: '/pages/news/detail/detail?id=' + e.currentTarget.dataset.id })
  },

  toggleSave(e) {
    const id = e.currentTarget.dataset.id
    store.toggleArticleSaved(id)
    this.applyFilter()
  }
})
