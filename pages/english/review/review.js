const store = require('../../../utils/store')
const srs = require('../../../utils/srs')
const game = require('../../../utils/game')

Page({
  data: {
    queue: [],
    index: 0,
    current: null,
    revealed: false,
    finished: false,
    empty: false,
    progressPercent: 0,
    summary: { total: 0, known: 0, fuzzy: 0, unknown: 0 }
  },

  onLoad(query) {
    const bank = query.bank || 'cet4'
    const mode = query.mode || 'review'
    const settings = store.getSettings()

    // 词根串记：按传入的词 id 直接组队
    if (query.ids) {
      const map = {}
      store.getAllWords().forEach(function (w) {
        map[w.id] = w
      })
      const picked = query.ids.split(',').map(function (id) {
        return map[id]
      }).filter(function (w) {
        return w
      })
      this.stat = { known: 0, fuzzy: 0, unknown: 0 }
      if (picked.length === 0) {
        this.setData({ empty: true })
        return
      }
      this.setData({ queue: picked })
      this.show(0)
      return
    }

    const words = store.getAllWords().filter(function (w) {
      return w.domain === bank
    })

    let queue = []
    if (mode === 'new') {
      queue = store.getNewWords(words, settings.dailyNew)
    } else {
      queue = store.getDueWords(words)
      if (queue.length === 0) {
        queue = store.getNewWords(words, settings.dailyNew)
      }
    }
    queue = queue.slice(0, Math.max(settings.dailyReview, settings.dailyNew))

    this.stat = { known: 0, fuzzy: 0, unknown: 0 }

    if (queue.length === 0) {
      this.setData({ empty: true })
      return
    }

    this.setData({ queue: queue })
    this.show(0)
  },

  show(i) {
    if (i >= this.data.queue.length) {
      this.finish()
      return
    }
    render(this, i)
  },

  reveal() {
    if (this.data.revealed) return
    this.setData({ revealed: true })
  },

  grade(e) {
    const grade = e.currentTarget.dataset.grade
    const word = this.data.current
    if (!word) return

    const existed = store.getProgress(word.id)
    let progress = existed || srs.createProgress(word.id)
    progress = srs.review(progress, grade)
    store.saveProgress(progress)
    store.recordReview(!existed)

    // 每评一次级 +3 XP
    const xpRes = game.addXp(3)
    if (xpRes.tip) wx.showToast({ title: xpRes.tip, icon: 'none' })

    if (grade === 'known') this.stat.known++
    else if (grade === 'fuzzy') this.stat.fuzzy++
    else this.stat.unknown++

    this.show(this.data.index + 1)
  },

  finish() {
    const s = this.stat
    this.setData({
      finished: true,
      summary: {
        total: s.known + s.fuzzy + s.unknown,
        known: s.known,
        fuzzy: s.fuzzy,
        unknown: s.unknown
      }
    })
  },

  back() {
    wx.navigateBack({
      fail() {
        wx.switchTab({ url: '/pages/english/index/index' })
      }
    })
  }
})

function render(page, i) {
  const total = page.data.queue.length
  page.setData({
    index: i,
    current: page.data.queue[i],
    revealed: false,
    progressPercent: Math.round((i / total) * 100)
  })
}
