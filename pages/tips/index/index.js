const tips = require('../../../data/tips')

Page({
  data: {
    keyword: '',
    tags: [],
    activeTag: '全部',
    list: []
  },

  onLoad() {
    const tags = ['全部']
    tips.forEach(function (t) {
      if (tags.indexOf(t.tag) === -1) tags.push(t.tag)
    })
    this.setData({ tags: tags })
    this.refresh()
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3 })
    }
  },

  refresh() {
    const keyword = this.data.keyword.trim().toLowerCase()
    const activeTag = this.data.activeTag

    const list = tips
      .filter(function (t) {
        if (activeTag !== '全部' && t.tag !== activeTag) return false
        if (!keyword) return true
        const text = (t.title + t.scene + t.practice + t.steps.join(' ')).toLowerCase()
        return text.indexOf(keyword) >= 0
      })
      .map(function (t) {
        return {
          id: t.id,
          title: t.title,
          tag: t.tag,
          scene: t.scene,
          shortcutCount: t.shortcuts.length
        }
      })

    this.setData({ list: list })
  },

  onSearch(e) {
    this.setData({ keyword: e.detail.value }, this.refresh)
  },

  pickTag(e) {
    this.setData({ activeTag: e.currentTarget.dataset.tag }, this.refresh)
  },

  openTip(e) {
    wx.navigateTo({ url: '/pages/tips/detail/detail?id=' + e.currentTarget.dataset.id })
  }
})
