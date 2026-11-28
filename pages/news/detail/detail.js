const store = require('../../../utils/store')
const news = require('../../../utils/news')

Page({
  data: {
    article: null,
    saved: false,
    note: ''
  },

  onLoad(query) {
    this.id = query.id

    const cached = news.findById(this.id)
    if (cached) {
      this.render(cached)
      return
    }

    // 缓存里没有（比如直接打开详情页），拉一次再找
    const self = this
    news.getArticles(function (list) {
      let found = null
      for (let i = 0; i < list.length; i++) {
        if (list[i].id === self.id) {
          found = list[i]
          break
        }
      }
      if (found) self.render(found)
      else wx.showToast({ title: '内容不存在', icon: 'none' })
    })
  },

  render(article) {
    store.recordArticle(article.id)
    store.markArticleRead(article.id)
    this.setData({
      article: article,
      saved: store.isArticleSaved(article.id),
      note: store.getNote('article:' + article.id)
    })
  },

  toggleSave() {
    const next = store.toggleArticleSaved(this.id)
    this.setData({ saved: next })
    wx.showToast({ title: next ? '已收藏' : '已取消收藏', icon: 'none' })
  },

  copyLink() {
    if (!this.data.article) return
    wx.setClipboardData({
      data: this.data.article.url,
      success() {
        wx.showToast({ title: '原文链接已复制', icon: 'none' })
      }
    })
  },

  onNoteInput(e) {
    this.setData({ note: e.detail.value })
  },

  saveNote() {
    store.setNote('article:' + this.id, this.data.note)
    wx.showToast({ title: '笔记已保存', icon: 'none' })
  }
})
