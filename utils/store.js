const srs = require('./srs')
const builtinWords = require('../data/words')

const DEFAULT_SETTINGS = { dailyNew: 10, dailyReview: 20 }

function read(key, fallback) {
  try {
    const v = wx.getStorageSync(key)
    return v === '' || v === undefined || v === null ? fallback : v
  } catch (e) {
    return fallback
  }
}

function write(key, value) {
  try {
    wx.setStorageSync(key, value)
  } catch (e) {
    // 存储失败时静默，避免中断交互
  }
}

function ensureInit() {
  if (!read('__init', false)) {
    write('wp', {})
    write('logs', {})
    write('articleState', { saved: [], read: [] })
    write('notes', {})
    write('customWords', [])
    write('sources', [])
    write('settings', DEFAULT_SETTINGS)
    write('__init', true)
  }
}

function pad(n) {
  return n < 10 ? '0' + n : '' + n
}

function dateKey(d) {
  const t = d || new Date()
  return t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate())
}

function dayIndex() {
  return Math.floor(Date.now() / 86400000)
}

/* ---------- 口语 ---------- */

function getSpokenLog() {
  return read('spokenLog', {})
}

// 记录某天学过的口语句子
function markSpoken(id) {
  const log = getSpokenLog()
  log[dateKey(new Date())] = id
  write('spokenLog', log)
  return log
}

/* ---------- 单词 ---------- */

function getAllWords() {
  return builtinWords.concat(read('customWords', []))
}

function getWord(id) {
  const all = getAllWords()
  for (let i = 0; i < all.length; i++) {
    if (all[i].id === id) return all[i]
  }
  return null
}

function getProgressMap() {
  return read('wp', {})
}

function getProgress(id) {
  const map = getProgressMap()
  return map[id] || null
}

function saveProgress(p) {
  const map = getProgressMap()
  map[p.wordId] = p
  write('wp', map)
}

function toggleFavorite(id) {
  const p = getProgress(id) || srs.createProgress(id)
  p.favorited = !p.favorited
  saveProgress(p)
  return p.favorited
}

function removeFromWrongBook(id) {
  const p = getProgress(id)
  if (!p) return
  p.inWrongBook = false
  saveProgress(p)
}

/** 到期待复习（已学过、未掌握、dueAt 已过） */
function getDueWords(words) {
  const map = getProgressMap()
  const now = Date.now()
  const list = words || getAllWords()
  const out = []
  for (let i = 0; i < list.length; i++) {
    const p = map[list[i].id]
    if (p && p.reviewCount > 0 && p.state !== 'mastered' && p.dueAt <= now) {
      out.push(list[i])
    }
  }
  return out
}

/** 还没建过进度的词（按词库顺序） */
function getNewWords(words, limit) {
  const map = getProgressMap()
  const list = words || getAllWords()
  const out = []
  for (let i = 0; i < list.length; i++) {
    if (!map[list[i].id]) out.push(list[i])
    if (limit && out.length >= limit) break
  }
  return out
}

function getWrongWords(words) {
  const map = getProgressMap()
  const list = words || getAllWords()
  return list.filter(function (w) {
    const p = map[w.id]
    return p && p.inWrongBook
  })
}

function getFavoriteWords(words) {
  const map = getProgressMap()
  const list = words || getAllWords()
  return list.filter(function (w) {
    const p = map[w.id]
    return p && p.favorited
  })
}

function getLearnedWords(words) {
  const map = getProgressMap()
  const list = words || getAllWords()
  return list.filter(function (w) {
    const p = map[w.id]
    return p && p.reviewCount > 0
  })
}

/* ---------- 学习记录 ---------- */

function getLogs() {
  return read('logs', {})
}

function emptyLog() {
  return {
    reviewed: 0,
    newWords: 0,
    answered: 0,
    correct: 0,
    articleRead: 0,
    tipStudied: false,
    articles: [],
    tips: []
  }
}

function getLog(key) {
  const k = key || dateKey()
  const logs = getLogs()
  return logs[k] || emptyLog()
}

function saveLog(log, key) {
  const k = key || dateKey()
  const logs = getLogs()
  logs[k] = log
  write('logs', logs)
}

function recordReview(isNew) {
  const log = getLog()
  log.reviewed = (log.reviewed || 0) + 1
  if (isNew) log.newWords = (log.newWords || 0) + 1
  saveLog(log)
}

function recordQuiz(correct) {
  const log = getLog()
  log.answered = (log.answered || 0) + 1
  if (correct) log.correct = (log.correct || 0) + 1
  saveLog(log)
}

function recordArticle(id) {
  const log = getLog()
  const list = log.articles || []
  if (list.indexOf(id) === -1) {
    list.push(id)
    log.articles = list
    log.articleRead = list.length
    saveLog(log)
  }
}

function recordTip(id) {
  const log = getLog()
  const list = log.tips || []
  if (list.indexOf(id) === -1) {
    list.push(id)
    log.tips = list
  }
  log.tipStudied = true
  saveLog(log)
}

function isCompleted(log) {
  return log.reviewed > 0 && (log.articleRead || 0) > 0 && !!log.tipStudied
}

function getStreak() {
  const logs = getLogs()
  const cursor = new Date()
  if (!isCompleted(getLog(dateKey(cursor)))) {
    cursor.setDate(cursor.getDate() - 1)
  }
  let streak = 0
  while (true) {
    const log = logs[dateKey(cursor)]
    if (log && isCompleted(log)) {
      streak++
      cursor.setDate(cursor.getDate() - 1)
    } else {
      break
    }
  }
  return streak
}

/* ---------- 资讯状态 ---------- */

function getArticleState() {
  return read('articleState', { saved: [], read: [] })
}

function toggleArticleSaved(id) {
  const state = getArticleState()
  const idx = state.saved.indexOf(id)
  if (idx >= 0) state.saved.splice(idx, 1)
  else state.saved.push(id)
  write('articleState', state)
  return idx < 0
}

function isArticleSaved(id) {
  return getArticleState().saved.indexOf(id) >= 0
}

function markArticleRead(id) {
  const state = getArticleState()
  if (state.read.indexOf(id) === -1) {
    state.read.push(id)
    write('articleState', state)
  }
}

function getSavedArticles() {
  const saved = getArticleState().saved
  return saved
}

/* ---------- 笔记 ---------- */

function getNotes() {
  return read('notes', {})
}

function getNote(refKey) {
  const notes = getNotes()
  return notes[refKey] || ''
}

function setNote(refKey, content) {
  const notes = getNotes()
  notes[refKey] = content
  write('notes', notes)
}

/* ---------- 设置 / 源 / 备份 ---------- */

function getSettings() {
  return Object.assign({}, DEFAULT_SETTINGS, read('settings', {}))
}

function saveSettings(patch) {
  const next = Object.assign(getSettings(), patch)
  write('settings', next)
  return next
}

function getSources() {
  return read('sources', [])
}

function addSource(source) {
  const list = getSources()
  list.push(source)
  write('sources', list)
}

function removeSource(url) {
  const list = getSources().filter(function (s) {
    return s.url !== url
  })
  write('sources', list)
}

function addCustomWords(words) {
  const list = read('customWords', [])
  const next = list.concat(words)
  write('customWords', next)
  return next.length
}

function getCustomWords() {
  return read('customWords', [])
}

// 只允许修改自定义词条，内置词条在代码里
function updateCustomWord(id, patch) {
  const list = read('customWords', [])
  let changed = false
  const next = list.map(function (w) {
    if (w.id !== id) return w
    changed = true
    return Object.assign({}, w, patch)
  })
  if (changed) write('customWords', next)
  return changed
}

function exportAll() {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    progress: getProgressMap(),
    logs: getLogs(),
    articleState: getArticleState(),
    notes: getNotes(),
    customWords: getCustomWords(),
    spokenLog: getSpokenLog(),
    sources: getSources(),
    settings: getSettings()
  }
}

function resetLearning() {
  write('wp', {})
  write('logs', {})
  write('articleState', { saved: [], read: [] })
}

module.exports = {
  ensureInit: ensureInit,
  dateKey: dateKey,
  dayIndex: dayIndex,

  getAllWords: getAllWords,
  getWord: getWord,
  getProgress: getProgress,
  getProgressMap: getProgressMap,
  saveProgress: saveProgress,
  toggleFavorite: toggleFavorite,
  removeFromWrongBook: removeFromWrongBook,
  getDueWords: getDueWords,
  getNewWords: getNewWords,
  getWrongWords: getWrongWords,
  getFavoriteWords: getFavoriteWords,
  getLearnedWords: getLearnedWords,

  getLog: getLog,
  getLogs: getLogs,
  recordReview: recordReview,
  recordQuiz: recordQuiz,
  recordArticle: recordArticle,
  recordTip: recordTip,
  isCompleted: isCompleted,
  getStreak: getStreak,

  getArticleState: getArticleState,
  toggleArticleSaved: toggleArticleSaved,
  isArticleSaved: isArticleSaved,
  markArticleRead: markArticleRead,
  getSavedArticles: getSavedArticles,

  getNote: getNote,
  setNote: setNote,
  getSpokenLog: getSpokenLog,
  markSpoken: markSpoken,

  getSettings: getSettings,
  saveSettings: saveSettings,
  getSources: getSources,
  addSource: addSource,
  removeSource: removeSource,
  addCustomWords: addCustomWords,
  getCustomWords: getCustomWords,
  updateCustomWord: updateCustomWord,
  exportAll: exportAll,
  resetLearning: resetLearning
}
