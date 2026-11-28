const store = require('../../../utils/store')

Page({
  data: {
    tab: 'wrong',
    list: []
  },

  onLoad(query) {
    this.setData({ tab: query.tab === 'fav' ? 'fav' : 'wrong' })
  },

  onShow() {
    this.refresh()
  },

  refresh() {
    const isWrong = this.data.tab === 'wrong'
    const words = isWrong ? store.getWrongWords() : store.getFavoriteWords()
    this.setData({
      list: words.map(function (w) {
        return { id: w.id, word: w.word, phonetic: w.phonetic, meaning: w.meaning }
      })
    })
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    if (tab === this.data.tab) return
    this.setData({ tab: tab }, this.refresh)
  },

  openWord(e) {
    wx.navigateTo({ url: '/pages/english/detail/detail?id=' + e.currentTarget.dataset.id })
  },

  remove(e) {
    const id = e.currentTarget.dataset.id
    if (this.data.tab === 'wrong') {
      store.removeFromWrongBook(id)
    } else {
      store.toggleFavorite(id)
    }
    this.refresh()
  }
})
