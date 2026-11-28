const tips = require('../../../data/tips')

const LEVEL_NAME = { 1: '入门', 2: '进阶', 3: '高级' }

Page({
  data: {
    keyword: '',
    tags: [],
    activeTag: '全部',
    total: 0,
    lv1: 0,
    lv2: 0,
    lv3: 0,
    list: []
  },

  onLoad() {
    const tags = ['全部']
    const levelCount = { 1: 0, 2: 0, 3: 0 }
    tips.forEach(function (t) {
      if (tags.indexOf(t.tag) === -1) tags.push(t.tag)
      levelCount[t.level || 1]++
    })
    this.setData({
      tags: tags,
      total: tips.length,
      lv1: levelCount[1],
      lv2: levelCount[2],
      lv3: levelCount[3]
    })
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
        const lessonText = (t.lesson || []).join(' ')
        const text = (t.title + t.scene + t.practice + t.steps.join(' ') + lessonText).toLowerCase()
        return text.indexOf(keyword) >= 0
      })
      .sort(function (a, b) {
        return (a.level || 1) - (b.level || 1)
      })
      .map(function (t) {
        return {
          id: t.id,
          title: t.title,
          tag: t.tag,
          level: t.level || 1,
          levelName: LEVEL_NAME[t.level || 1],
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
