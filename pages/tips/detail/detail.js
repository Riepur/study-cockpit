const store = require('../../../utils/store')
const tips = require('../../../data/tips')
const game = require('../../../utils/game')

Page({
  data: {
    tip: null,
    videoLinks: [],
    note: ''
  },

  onLoad(query) {
    this.id = query.id
    const tip = findTip(query.id)
    if (!tip) {
      wx.showToast({ title: '卡片不存在', icon: 'none' })
      return
    }
    store.recordTip(tip.id)

    // 学一个技巧 +5 XP
    const xpRes = game.addXp(5)
    if (xpRes.tip) wx.showToast({ title: xpRes.tip, icon: 'none' })

    // 一个技巧可以挂多条视频：videos 数组优先，兼容旧的单个 video 字段
    let videoLinks = []
    if (Array.isArray(tip.videos)) videoLinks = tip.videos
    else if (tip.video) videoLinks = [tip.video]

    this.setData({
      tip: tip,
      videoLinks: videoLinks,
      note: store.getNote('tip:' + tip.id)
    })
  },

  copyRef() {
    if (!this.data.tip || !this.data.tip.refUrl) return
    wx.setClipboardData({
      data: this.data.tip.refUrl,
      success() {
        wx.showToast({ title: '参考链接已复制', icon: 'none' })
      }
    })
  },

  copyVideo(e) {
    const url = e.currentTarget.dataset.url
    if (!url) return
    wx.setClipboardData({
      data: url,
      success() {
        wx.showToast({ title: '视频链接已复制，去浏览器打开', icon: 'none' })
      }
    })
  },

  onNoteInput(e) {
    this.setData({ note: e.detail.value })
  },

  saveNote() {
    store.setNote('tip:' + this.id, this.data.note)
    wx.showToast({ title: '笔记已保存', icon: 'none' })
  }
})

function findTip(id) {
  for (let i = 0; i < tips.length; i++) {
    if (tips[i].id === id) return tips[i]
  }
  return null
}
