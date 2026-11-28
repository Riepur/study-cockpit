const store = require('../../utils/store')

// 把一行拆成「单词 + 剩余部分」，优先用显式分隔符，其次用空格
function splitWordLine(line) {
  for (let i = 0; i < line.length; i++) {
    const ch = line.charAt(i)
    if (ch === ',' || ch === '，' || ch === '|' || ch === '；' || ch === ';') {
      // 分隔符前不含空格才当作单词/释义的分界，避免把释义里的逗号切断
      if (/\s/.test(line.slice(0, i))) break
      return { word: line.slice(0, i), rest: line.slice(i + 1) }
    }
  }
  const sp = line.search(/\s/)
  if (sp > 0) {
    return { word: line.slice(0, sp), rest: line.slice(sp + 1) }
  }
  return { word: line, rest: '' }
}

// 剩余部分若以 /音标/ 开头，把音标单独拆出来
function takePhonetic(str) {
  const s = String(str).trim()
  if (s.charAt(0) === '/') {
    const end = s.indexOf('/', 1)
    if (end > 1) {
      return { phonetic: s.slice(0, end + 1), rest: s.slice(end + 1).trim() }
    }
  }
  return { phonetic: '', rest: s }
}

// 纯文本单词本 → 词条数组
function parseWordText(text, domain) {
  const lines = String(text).split(/\r?\n/)
  const base = Date.now()
  const list = []
  let skipped = 0

  lines.forEach(function (raw) {
    let line = String(raw).trim()
    if (!line || line.charAt(0) === '#') return
    // 去掉行首序号，如 "1. abandon" "2、abandon"
    line = line.replace(/^\d+\s*[.、)）]\s*/, '')

    let word = ''
    let phonetic = ''
    let meaning = ''

    if (line.indexOf('\t') >= 0) {
      const cols = line.split('\t').map(function (s) { return s.trim() }).filter(function (s) { return s })
      word = cols[0] || ''
      if (cols.length >= 3) {
        const ph = takePhonetic(cols[1])
        if (ph.phonetic) {
          phonetic = ph.phonetic
          meaning = (ph.rest ? ph.rest + ' ' : '') + cols.slice(2).join(' ')
        } else {
          meaning = cols.slice(1).join(' ')
        }
      } else {
        const ph = takePhonetic(cols[1] || '')
        phonetic = ph.phonetic
        meaning = ph.rest
      }
    } else {
      const parts = splitWordLine(line)
      word = parts.word.trim()
      const ph = takePhonetic(parts.rest)
      phonetic = ph.phonetic
      meaning = ph.rest
    }

    word = word.trim()
    // 只输单词也行，释义留空后续在详情页补
    if (!/^[a-zA-Z]/.test(word) || word.length > 40) {
      skipped++
      return
    }

    list.push({
      id: 'u' + base + '_' + list.length,
      word: word,
      phonetic: phonetic,
      pos: '',
      meaning: meaning,
      example: '',
      exampleCn: '',
      domain: domain,
      level: 2
    })
  })

  return { list: list, skipped: skipped }
}

Page({
  data: {
    stats: { words: 0, learned: 0, logs: 0, custom: 0 },
    dailyNew: 10,
    sources: [],
    sourceName: '',
    sourceUrl: '',
    sourceCat: '模型',
    categories: ['模型', '产品', '开源', '研究', '行业'],
    importText: '',
    importDomain: 'cet4',
    importDomainIndex: 0,
    importDomains: ['四级词汇', '软件英语']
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

  onImportDomain(e) {
    const i = Number(e.detail.value)
    this.setData({
      importDomainIndex: i,
      importDomain: i === 1 ? 'software' : 'cet4'
    })
  },

  importWords() {
    const text = this.data.importText.trim()
    if (!text) {
      wx.showToast({ title: '请粘贴单词或 JSON', icon: 'none' })
      return
    }

    let items = []
    let skipped = 0

    // 以 [ 或 { 开头按 JSON 处理，否则按纯文本单词本处理
    if (text.charAt(0) === '[' || text.charAt(0) === '{') {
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
      const base = Date.now()
      parsed.forEach(function (item, i) {
        if (!item || !item.word) {
          skipped++
          return
        }
        items.push({
          id: 'u' + base + i,
          word: String(item.word),
          phonetic: item.phonetic || '',
          pos: item.pos || '',
          meaning: String(item.meaning || ''),
          example: item.example || '',
          exampleCn: item.exampleCn || '',
          domain: item.domain === 'software' ? 'software' : 'cet4',
          level: item.level || 2
        })
      })
    } else {
      const res = parseWordText(text, this.data.importDomain)
      items = res.list
      skipped = res.skipped
    }

    if (items.length === 0) {
      wx.showToast({ title: '没解析到有效词条', icon: 'none' })
      return
    }

    // 去重：词库已有的 + 本批重复的
    const exist = {}
    store.getAllWords().forEach(function (w) {
      if (w && w.word) exist[String(w.word).toLowerCase()] = true
    })
    const valid = []
    let dup = 0
    items.forEach(function (w) {
      const key = String(w.word).toLowerCase()
      if (exist[key]) {
        dup++
        return
      }
      exist[key] = true
      valid.push(w)
    })

    if (valid.length === 0) {
      wx.showToast({ title: '都是已有单词，未导入', icon: 'none' })
      return
    }

    const total = store.addCustomWords(valid)
    this.setData({ importText: '' })
    this.refresh()
    wx.showModal({
      title: '导入完成',
      content: '新增 ' + valid.length + ' 条，重复 ' + dup + ' 条，跳过 ' + skipped + ' 条。自定义词条共 ' + total + ' 条。',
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
