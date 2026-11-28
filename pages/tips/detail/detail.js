const store = require('../../../utils/store')
const tips = require('../../../data/tips')

Page({
  data: {
    tip: null,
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
    this.setData({
      tip: tip,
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
