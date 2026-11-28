const store = require('../../../utils/store')
const roots = require('../../../data/roots')

Page({
  data: {
    groups: []
  },

  onLoad() {
    const map = {}
    store.getAllWords().forEach(function (w) {
      map[w.id] = w
    })

    const groups = roots.map(function (g) {
      const words = g.ids.map(function (id) { return map[id] }).filter(function (w) { return w })
      return {
        root: g.root,
        meaning: g.meaning,
        count: words.length,
        preview: words.slice(0, 4).map(function (w) { return w.word }).join('、'),
        ids: g.ids.join(',')
      }
    }).filter(function (g) {
      return g.count > 0
    })

    this.setData({ groups: groups })
  },

  openGroup(e) {
    wx.navigateTo({
      url: '/pages/english/review/review?ids=' + e.currentTarget.dataset.ids
    })
  }
})
