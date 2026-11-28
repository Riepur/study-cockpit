/**
 * 抓取 RSS -> 清洗 -> 去重 -> 写入 feeds/articles.json
 * 由 GitHub Actions 每天定时执行，也可本地 `npm run fetch` 手动跑。
 */
const fs = require('fs')
const path = require('path')
const crypto = require('crypto')
const Parser = require('rss-parser')

const MAX_ITEMS = 60        // 最多保留多少条
const KEEP_DAYS = 14        // 只保留最近多少天
const SUMMARY_LEN = 140     // 列表页摘要长度
const CONTENT_LEN = 2500    // 详情页正文长度上限

const parser = new Parser({
  timeout: 20000,
  headers: {
    'User-Agent':
      'Mozilla/5.0 (compatible; StudyCockpitFeed/1.0; +https://github.com)'
  }
})

function pad(n) {
  return n < 10 ? '0' + n : String(n)
}

function hashId(link) {
  return crypto.createHash('sha1').update(link).digest('hex').slice(0, 16)
}

function stripHtml(input) {
  return String(input || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<(br|\/p|\/div|\/li|\/h[1-6]|\/blockquote)[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\s*\n\s*/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .trim()
}

function toBeijing(ts) {
  const d = new Date(ts + 8 * 3600 * 1000)
  return (
    d.getUTCFullYear() +
    '-' + pad(d.getUTCMonth() + 1) +
    '-' + pad(d.getUTCDate()) +
    ' ' + pad(d.getUTCHours()) +
    ':' + pad(d.getUTCMinutes())
  )
}

function parseTime(raw) {
  if (!raw) return null
  const t = new Date(raw).getTime()
  if (isNaN(t)) return null
  return t
}

function makeSummary(item) {
  const raw =
    item.contentSnippet ||
    item.summary ||
    item.content ||
    item.description ||
    ''
  const text = stripHtml(raw).replace(/\s+/g, ' ')
  if (!text) return '（该来源未提供摘要）'
  return text.length > SUMMARY_LEN ? text.slice(0, SUMMARY_LEN) + '…' : text
}

// 详情页正文：优先取 RSS 的全文，段落用换行保留
function makeContent(item) {
  const raw =
    item['content:encoded'] ||
    item.content ||
    item.description ||
    item.summary ||
    item.contentSnippet ||
    ''
  const text = stripHtml(raw)
  if (!text) return ''
  return text.length > CONTENT_LEN ? text.slice(0, CONTENT_LEN) + '…' : text
}

// 主题标签：按关键词规则从标题和摘要里抽
const TOPIC_RULES = [
  { name: '大模型', keys: ['大模型', 'LLM', 'GPT', 'Claude', 'Gemini', 'Qwen', 'DeepSeek', '模型'] },
  { name: '开源', keys: ['开源', 'GitHub', 'Apache', 'MIT 协议', '仓库', 'open source'] },
  { name: '芯片算力', keys: ['芯片', 'GPU', '英伟达', 'NVIDIA', '算力', 'TPU', '半导体'] },
  { name: '融资收购', keys: ['融资', '估值', '收购', '上市', '营收', '亿元', '投资'] },
  { name: '产品发布', keys: ['发布', '上线', '推出', 'App', '工具', '更新'] },
  { name: '研究论文', keys: ['论文', '研究', '实验', '基准', 'benchmark', '团队提出'] },
  { name: '政策监管', keys: ['监管', '政策', '法案', '合规', '标准'] },
  { name: '机器人', keys: ['机器人', '具身', '自动驾驶', '传感器', '无人机'] },
  { name: '多模态', keys: ['多模态', '视频生成', '图像生成', '语音', 'Sora', '文生图'] },
  { name: '应用落地', keys: ['智能体', 'Agent', '企业', '行业', '落地', '场景'] }
]

function detectTopics(text) {
  const src = String(text || '')
  const out = []
  for (const rule of TOPIC_RULES) {
    const hit = rule.keys.some(function (k) {
      return src.indexOf(k) >= 0
    })
    if (hit) out.push(rule.name)
    if (out.length >= 3) break
  }
  return out
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch (e) {
    return fallback
  }
}

async function main() {
  const root = path.resolve(__dirname, '..')
  const sourcesPath = path.join(root, 'feeds', 'sources.json')
  const outPath = path.join(root, 'feeds', 'articles.json')

  const sources = readJson(sourcesPath, [])
  if (!Array.isArray(sources) || sources.length === 0) {
    console.error('feeds/sources.json 为空，退出')
    process.exit(1)
  }

  const existing = readJson(outPath, [])
  const merged = new Map()
  existing.forEach(function (a) {
    if (a && a.id) merged.set(a.id, a)
  })

  let okCount = 0
  const failures = []
  let added = 0

  for (const src of sources) {
    if (src.enabled === false) continue
    try {
      const feed = await parser.parseURL(src.url)
      const items = (feed.items || []).slice(0, 20)
      for (const item of items) {
        const link = String(item.link || '').trim()
        if (!link) continue

        const id = hashId(link)

        const title = stripHtml(item.title) || '无标题'
        const summary = makeSummary(item)

        // 已存在的条目也刷新摘要、正文和主题，便于给旧数据补全
        if (merged.has(id)) {
          const prev = merged.get(id)
          prev.summary = summary
          prev.content = makeContent(item)
          prev.topics = detectTopics(title + ' ' + summary)
          continue
        }

        const ts =
          parseTime(item.isoDate) ||
          parseTime(item.pubDate) ||
          parseTime(item.published) ||
          Date.now()

        merged.set(id, {
          id: id,
          title: title,
          summary: summary,
          content: makeContent(item),
          topics: detectTopics(title + ' ' + summary),
          source: src.name,
          category: src.category || '行业',
          publishedAt: toBeijing(ts),
          ts: ts,
          url: link
        })
        added++
      }
      okCount++
      console.log(`[ok] ${src.name} -> ${items.length} items`)
    } catch (err) {
      failures.push(`${src.name}: ${err.message}`)
      console.warn(`[fail] ${src.name}: ${err.message}`)
    }
  }

  const cutoff = Date.now() - KEEP_DAYS * 86400 * 1000
  const list = Array.from(merged.values())
    .filter(function (a) {
      return (a.ts || 0) >= cutoff
    })
    .sort(function (a, b) {
      return (b.ts || 0) - (a.ts || 0)
    })
    .slice(0, MAX_ITEMS)
    .map(function (a) {
      return {
        id: a.id,
        title: a.title,
        summary: a.summary,
        content: a.content || '',
        topics: Array.isArray(a.topics) ? a.topics : [],
        source: a.source,
        category: a.category,
        publishedAt: a.publishedAt,
        ts: a.ts,
        url: a.url
      }
    })

  fs.writeFileSync(outPath, JSON.stringify(list, null, 2) + '\n', 'utf8')

  console.log('---')
  console.log(`成功源: ${okCount}, 失败源: ${failures.length}, 新增: ${added}`)
  console.log(`写入 ${list.length} 条 -> feeds/articles.json`)

  // 全部源都失败才算任务失败，部分失败只记录
  if (okCount === 0) {
    console.error('所有源都抓取失败')
    process.exit(1)
  }
}

main().catch(function (err) {
  console.error(err)
  process.exit(1)
})
