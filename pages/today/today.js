const store = require('../../utils/store')
const tips = require('../../data/tips')
const news = require('../../utils/news')

const WEEK = ['日', '一', '二', '三', '四', '五', '六']

Page({
  data: {
    greeting: '',
    dateText: '',
    streak: 0,
    tasks: [],
    doneCount: 0,
    percent: 0,
    reviewCount: 0,
    newCount: 0,
    article: null,
    tip: null,
    weekDots: []
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
    this.refresh()
  },

  refresh() {
    const self = this
    news.getArticles(function (list) {
      self.render(list)
    })
  },

  render(list) {
    const all = store.getAllWords()
    const due = store.getDueWords(all)
    const settings = store.getSettings()
    const newWords = store.getNewWords(all, settings.dailyNew)
    const log = store.getLog()
    const day = store.dayIndex()

    const tip = tips[day % tips.length]
    const article = list.length ? list[day % list.length] : null

    const tasks = [
      {
        key: 'word',
        title: '复习单词',
        desc: due.length ? '今日待复习 ' + due.length + ' 个' : '今天的单词已清空',
        done: log.reviewed > 0,
        url: '/pages/english/review/review'
      },
      {
        key: 'news',
        title: '阅读今日 AI 简报',
        desc: article ? article.title : '暂无资讯，稍后再试',
        done: (log.articleRead || 0) > 0,
        url: article ? '/pages/news/detail/detail?id=' + article.id : ''
      },
      {
        key: 'tip',
        title: '学一个剪辑技巧',
        desc: tip.title,
        done: !!log.tipStudied,
        url: '/pages/tips/detail/detail?id=' + tip.id
      }
    ]

    const doneCount = tasks.filter(function (t) {
      return t.done
    }).length

    const now = new Date()
    const h = now.getHours()
    let greeting = '晚上好'
    if (h < 6) greeting = '夜深了'
    else if (h < 12) greeting = '早上好'
    else if (h < 18) greeting = '下午好'

    this.setData({
      greeting: greeting,
      dateText: now.getMonth() + 1 + '月' + now.getDate() + '日 星期' + WEEK[now.getDay()],
      streak: store.getStreak(),
      tasks: tasks,
      doneCount: doneCount,
      percent: Math.round((doneCount / tasks.length) * 100),
      reviewCount: due.length,
      newCount: newWords.length,
      article: article,
      tip: tip,
      weekDots: this.buildWeekDots()
    })
  },

  buildWeekDots() {
    const logs = store.getLogs()
    const out = []
    const cursor = new Date()
    const offset = (cursor.getDay() + 6) % 7 // 周一为一周起点
    cursor.setDate(cursor.getDate() - offset)
    for (let i = 0; i < 7; i++) {
      const key = store.dateKey(cursor)
      const log = logs[key]
      out.push({
        label: WEEK[cursor.getDay()],
        done: !!(log && store.isCompleted(log)),
        today: key === store.dateKey(new Date())
      })
      cursor.setDate(cursor.getDate() + 1)
    }
    return out
  },

  openTask(e) {
    const url = e.currentTarget.dataset.url
    if (!url) return
    wx.navigateTo({ url: url })
  },

  goReview() {
    wx.navigateTo({ url: '/pages/english/review/review' })
  },

  openArticle() {
    if (!this.data.article) return
    wx.navigateTo({ url: '/pages/news/detail/detail?id=' + this.data.article.id })
  },

  openTip() {
    if (!this.data.tip) return
    wx.navigateTo({ url: '/pages/tips/detail/detail?id=' + this.data.tip.id })
  },

  goAdmin() {
    wx.navigateTo({ url: '/pages/admin/admin' })
  }
})
