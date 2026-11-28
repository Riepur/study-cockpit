const store = require('../../../utils/store')
const srs = require('../../../utils/srs')

Page({
  data: {
    word: null,
    stateText: '未学',
    stateClass: 'st-new',
    favorited: false,
    nextReview: '',
    reviewCount: 0,
    wrongCount: 0,
    note: ''
  },

  onLoad(query) {
    this.wordId = query.id
    this.load()
  },

  onShow() {
    if (this.wordId) this.load()
  },

  load() {
    const word = store.getWord(this.wordId)
    if (!word) {
      wx.showToast({ title: '单词不存在', icon: 'none' })
      return
    }
    const progress = store.getProgress(this.wordId)
    this.setData({
      word: word,
      stateText: srs.stateText(progress),
      stateClass: srs.stateClass(progress),
      favorited: !!(progress && progress.favorited),
      reviewCount: progress ? progress.reviewCount : 0,
      wrongCount: progress ? progress.wrongCount : 0,
      nextReview: progress ? formatDue(progress.dueAt) : '尚未学习',
      note: store.getNote('word:' + this.wordId)
    })
  },

  toggleFav() {
    const next = store.toggleFavorite(this.wordId)
    this.setData({ favorited: next })
    wx.showToast({ title: next ? '已收藏' : '已取消收藏', icon: 'none' })
  },

  onNoteInput(e) {
    this.setData({ note: e.detail.value })
  },

  saveNote() {
    store.setNote('word:' + this.wordId, this.data.note)
    wx.showToast({ title: '笔记已保存', icon: 'none' })
  },

  editMeaning() {
    const word = this.data.word
    const self = this
    wx.showModal({
      title: '释义',
      editable: true,
      placeholderText: '例如 放弃；抛弃',
      content: word.meaning || '',
      success(res) {
        if (!res.confirm) return
        const val = (res.content || '').trim()
        if (!val) return
        const ok = store.updateCustomWord(word.id, { meaning: val })
        if (!ok) {
          wx.showToast({ title: '内置词条请在词库文件中修改', icon: 'none' })
          return
        }
        self.load()
        wx.showToast({ title: '已保存', icon: 'none' })
      }
    })
  },

  goReview() {
    const word = this.data.word
    wx.navigateTo({ url: '/pages/english/review/review?bank=' + word.domain })
  }
})

function formatDue(ts) {
  if (!ts) return '尚未学习'
  const diff = ts - Date.now()
  if (diff <= 0) return '今天复习'
  const days = Math.ceil(diff / 86400000)
  return days + ' 天后复习'
}
