const store = require('../../../utils/store')
const srs = require('../../../utils/srs')
const roots = require('../../../data/roots')

const PAGE_SIZE = 40

Page({
  data: {
    bank: 'cet4',
    rootCount: roots.length,
    percent: 0,
    stats: { learned: 0, due: 0, mastered: 0, wrong: 0, fav: 0, newCount: 0, total: 0 },
    list: []
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
    }
    this.refresh()
  },

  refresh() {
    const bank = this.data.bank
    const all = store.getAllWords()
    const words = all.filter(function (w) {
      return w.domain === bank
    })
    const map = store.getProgressMap()

    let learned = 0
    let due = 0
    let mastered = 0
    let wrong = 0
    let fav = 0

    const list = words.map(function (w) {
      const p = map[w.id]
      if (p && p.reviewCount > 0) learned++
      if (p && p.reviewCount > 0 && p.state !== 'mastered' && p.dueAt <= Date.now()) due++
      if (p && p.state === 'mastered') mastered++
      if (p && p.inWrongBook) wrong++
      if (p && p.favorited) fav++
      return {
        id: w.id,
        word: w.word,
        meaning: w.meaning,
        stateText: srs.stateText(p),
        stateClass: srs.stateClass(p)
      }
    })

    this.allList = list
    this.setData({
      list: list.slice(0, PAGE_SIZE),
      percent: words.length ? Math.round((learned / words.length) * 100) : 0,
      stats: {
        learned: learned,
        due: due,
        mastered: mastered,
        wrong: wrong,
        fav: fav,
        newCount: words.length - learned,
        total: words.length
      }
    })
  },

  // 词库有两千多条，滚动到底部分批加载，避免一次渲染卡顿
  onReachBottom() {
    const all = this.allList || []
    const shown = this.data.list.length
    if (shown >= all.length) return
    this.setData({ list: all.slice(0, shown + PAGE_SIZE) })
  },

  switchBank(e) {
    const bank = e.currentTarget.dataset.bank
    if (bank === this.data.bank) return
    this.setData({ bank: bank }, this.refresh)
  },

  startReview() {
    if (this.data.stats.due === 0 && this.data.stats.newCount === 0) {
      wx.showToast({ title: '这个词库已学完', icon: 'none' })
      return
    }
    wx.navigateTo({ url: '/pages/english/review/review?bank=' + this.data.bank })
  },

  goNew() {
    wx.navigateTo({ url: '/pages/english/review/review?bank=' + this.data.bank + '&mode=new' })
  },

  goQuiz() {
    wx.navigateTo({ url: '/pages/english/quiz/quiz?bank=' + this.data.bank })
  },

  goWrong() {
    wx.navigateTo({ url: '/pages/english/book/book?tab=wrong' })
  },

  goRoots() {
    wx.navigateTo({ url: '/pages/english/roots/roots' })
  },

  goFav() {
    wx.navigateTo({ url: '/pages/english/book/book?tab=fav' })
  },

  openWord(e) {
    wx.navigateTo({ url: '/pages/english/detail/detail?id=' + e.currentTarget.dataset.id })
  }
})
