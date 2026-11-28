const store = require('../../../utils/store')
const news = require('../../../utils/news')
const game = require('../../../utils/game')

Page({
  data: {
    article: null,
    paragraphs: [],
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

    // 读一条资讯 +5 XP
    const xpRes = game.addXp(5)
    if (xpRes.tip) wx.showToast({ title: xpRes.tip, icon: 'none' })

    // 正文按段落拆开显示；没有正文时回落到摘要
    const text = article.content || article.summary || ''
    const paragraphs = text.split('\n').map(function (s) {
      return s.trim()
    }).filter(function (s) {
      return s
    })

    this.setData({
      article: article,
      paragraphs: paragraphs,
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
