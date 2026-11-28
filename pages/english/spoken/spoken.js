const store = require('../../../utils/store')
const list = require('../../../data/spoken')
const audio = require('../../../utils/audio')
const game = require('../../../utils/game')

Page({
  data: {
    today: null,
    todayDone: false,
    items: [],
    doneIds: {}
  },

  onLoad() {
    const day = store.dayIndex()
    const today = list[day % list.length]
    const log = store.getSpokenLog()
    const doneIds = {}
    Object.keys(log).forEach(function (k) {
      doneIds[log[k]] = true
    })

    this.setData({
      today: today,
      todayDone: !!doneIds[today.id],
      items: list,
      doneIds: doneIds
    })
  },

  playToday() {
    if (this.data.today) audio.play(this.data.today.en, 2)
  },

  markToday() {
    const t = this.data.today
    if (!t || this.data.todayDone) return
    store.markSpoken(t.id)

    // 学一句口语 +3 XP
    const xpRes = game.addXp(3)

    const doneIds = this.data.doneIds
    doneIds[t.id] = true
    this.setData({ todayDone: true, doneIds: doneIds })
    wx.showToast({ title: '今日口语完成', icon: 'none' })
    if (xpRes.tip) {
      setTimeout(function () {
        wx.showToast({ title: xpRes.tip, icon: 'none' })
      }, 900)
    }
  },

  playItem(e) {
    audio.play(e.currentTarget.dataset.en, 2)
  },

  onHide() {
    audio.stop()
  }
})
