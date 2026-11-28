const store = require('../../utils/store')

Page({
  data: {
    stats: { words: 0, learned: 0, logs: 0, custom: 0 },
    dailyNew: 10,
    sources: [],
    sourceName: '',
    sourceUrl: '',
    sourceCat: '模型',
    categories: ['模型', '产品', '开源', '研究', '行业'],
    importText: ''
  },

  onShow() {
    this.refresh()
  },

  refresh() {
    const map = store.getProgressMap()
    const logs = store.getLogs()
    const settings = store.getSettings()
    const all = store.getAllWords()

    let learned = 0
    all.forEach(function (w) {
      if (map[w.id] && map[w.id].reviewCount > 0) learned++
    })

    this.setData({
      stats: {
        words: all.length,
        learned: learned,
        logs: Object.keys(logs).length,
        custom: store.getCustomWords().length
      },
      dailyNew: settings.dailyNew,
      sources: store.getSources()
    })
  },

  onDailyNew(e) {
    this.setData({ dailyNew: e.detail.value })
  },

  saveDailyNew() {
    const n = parseInt(this.data.dailyNew, 10)
    if (!n || n < 1 || n > 50) {
      wx.showToast({ title: '请输入 1-50 的数字', icon: 'none' })
      return
    }
    store.saveSettings({ dailyNew: n })
    wx.showToast({ title: '已保存', icon: 'none' })
    this.refresh()
  },

  onSourceName(e) {
    this.setData({ sourceName: e.detail.value })
  },

  onSourceUrl(e) {
    this.setData({ sourceUrl: e.detail.value })
  },

  onSourceCat(e) {
    this.setData({ sourceCat: this.data.categories[e.detail.value] })
  },

  addSource() {
    const name = this.data.sourceName.trim()
    const url = this.data.sourceUrl.trim()
    if (!name || !url) {
      wx.showToast({ title: '源名称和地址都要填', icon: 'none' })
      return
    }
    store.addSource({
      name: name,
      url: url,
      category: this.data.sourceCat,
      enabled: true,
      addedAt: Date.now()
    })
    this.setData({ sourceName: '', sourceUrl: '' })
    this.refresh()
    wx.showToast({ title: '已添加，等待云函数接入', icon: 'none' })
  },

  removeSource(e) {
    const url = e.currentTarget.dataset.url
    const self = this
    wx.showModal({
      title: '删除资讯源',
      content: '确定要删除这个源吗？',
      success(res) {
        if (res.confirm) {
          store.removeSource(url)
          self.refresh()
        }
      }
    })
  },

  onImportInput(e) {
    this.setData({ importText: e.detail.value })
  },

  importWords() {
    const text = this.data.importText.trim()
    if (!text) {
      wx.showToast({ title: '请粘贴 JSON', icon: 'none' })
      return
    }
    let parsed
    try {
      parsed = JSON.parse(text)
    } catch (err) {
      wx.showToast({ title: 'JSON 格式有误', icon: 'none' })
      return
    }
    if (!Array.isArray(parsed)) {
      wx.showToast({ title: '需要一个数组', icon: 'none' })
      return
    }
    const valid = []
    const base = Date.now()
    parsed.forEach(function (item, i) {
      if (!item || !item.word || !item.meaning) return
      valid.push({
        id: 'u' + base + i,
        word: String(item.word),
        phonetic: item.phonetic || '',
        pos: item.pos || '',
        meaning: String(item.meaning),
        example: item.example || '',
        exampleCn: item.exampleCn || '',
        domain: item.domain === 'software' ? 'software' : 'cet4',
        level: item.level || 2
      })
    })
    if (valid.length === 0) {
      wx.showToast({ title: '没有有效词条（需要 word / meaning）', icon: 'none' })
      return
    }
    const total = store.addCustomWords(valid)
    this.setData({ importText: '' })
    this.refresh()
    wx.showModal({
      title: '导入完成',
      content: '本次导入 ' + valid.length + ' 条，当前自定义词条共 ' + total + ' 条。',
      showCancel: false
    })
  },

  exportBackup() {
    const data = store.exportAll()
    wx.setClipboardData({
      data: JSON.stringify(data),
      success() {
        wx.showModal({
          title: '备份已复制',
          content: '学习数据已复制到剪贴板，请粘贴到记事本或笔记软件中长期保存。',
          showCancel: false
        })
      }
    })
  },

  resetAll() {
    const self = this
    wx.showModal({
      title: '清空学习记录',
      content: '会清除复习进度、错词本、收藏和学习日志，笔记与自定义单词保留。确定继续吗？',
      confirmColor: '#E05A4E',
      success(res) {
        if (res.confirm) {
          store.resetLearning()
          self.refresh()
          wx.showToast({ title: '已清空', icon: 'none' })
        }
      }
    })
  }
})
