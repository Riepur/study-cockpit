/**
 * 资讯示例数据（Mock）
 * 正式版由云函数抓取 RSS 后写入 articles 集合，
 * 这里只保留标题、摘要、来源、链接、分类、发布时间。
 */
const articles = [
  {
    id: 'a01',
    title: '多模态大模型开始支持实时视频输入',
    summary: '新版本把视频流接入推理链路，延迟压到 1 秒以内，可边看边答。',
    source: '机器之心',
    category: '模型',
    publishedAt: '2026-11-28 08:20',
    url: 'https://example.com/a01'
  },
  {
    id: 'a02',
    title: 'AI 笔记工具上线本地离线模式',
    summary: '模型权重下放到端侧，断网也能做摘要和标签整理。',
    source: '量子位',
    category: '产品',
    publishedAt: '2026-11-28 07:45',
    url: 'https://example.com/a02'
  },
  {
    id: 'a03',
    title: '轻量级推理框架发布 1.0，主打端侧部署',
    summary: '核心运行时只有 2MB，支持 INT4 量化，手机端可跑 7B 模型。',
    source: 'InfoQ',
    category: '开源',
    publishedAt: '2026-11-27 21:10',
    url: 'https://example.com/a03'
  },
  {
    id: 'a04',
    title: '新论文提出更高效的稀疏注意力方法',
    summary: '在长文本任务上把显存占用降低约 40%，精度基本无损。',
    source: 'arXiv 速递',
    category: '研究',
    publishedAt: '2026-11-27 18:30',
    url: 'https://example.com/a04'
  },
  {
    id: 'a05',
    title: '开发者调查：AI 编程助手使用率持续上升',
    summary: '超过六成受访者每天使用，代码审查环节的依赖度增长最快。',
    source: 'Hacker News',
    category: '行业',
    publishedAt: '2026-11-27 15:02',
    url: 'https://example.com/a05'
  },
  {
    id: 'a06',
    title: '推理模型在数学基准上刷新纪录',
    summary: '通过延长思考链与自检机制，竞赛级题目正确率提升明显。',
    source: '机器之心',
    category: '模型',
    publishedAt: '2026-11-27 11:40',
    url: 'https://example.com/a06'
  },
  {
    id: 'a07',
    title: '剪辑软件加入 AI 音频降噪与自动卡点',
    summary: '一键分离人声环境声，并根据音乐节拍自动生成切点。',
    source: '影视工业网',
    category: '产品',
    publishedAt: '2026-11-26 20:15',
    url: 'https://example.com/a07'
  },
  {
    id: 'a08',
    title: '开源语音识别项目新增中文实时字幕',
    summary: '流式识别延迟约 300ms，支持自定义术语表纠正专有名词。',
    source: 'GitHub Trending',
    category: '开源',
    publishedAt: '2026-11-26 16:50',
    url: 'https://example.com/a08'
  },
  {
    id: 'a09',
    title: '小模型微调在垂直领域追平大模型',
    summary: '在客服与法律问答任务上，7B 模型经高质量数据微调后效果接近。',
    source: 'arXiv 速递',
    category: '研究',
    publishedAt: '2026-11-26 10:05',
    url: 'https://example.com/a09'
  },
  {
    id: 'a10',
    title: '云厂商下调 GPU 推理价格',
    summary: '按量计费下降约三成，长上下文场景的单价降幅更明显。',
    source: 'InfoQ',
    category: '行业',
    publishedAt: '2026-11-25 22:30',
    url: 'https://example.com/a10'
  },
  {
    id: 'a11',
    title: '浏览器内置 AI 摘要，支持划词提问',
    summary: '选中网页任意段落后可直接提问，答案附带原文出处。',
    source: '量子位',
    category: '产品',
    publishedAt: '2026-11-25 14:12',
    url: 'https://example.com/a11'
  },
  {
    id: 'a12',
    title: '向量数据库发布混合检索新版本',
    summary: '关键词与向量检索融合排序，长文档召回率提升约 18%。',
    source: 'GitHub Trending',
    category: '开源',
    publishedAt: '2026-11-25 09:48',
    url: 'https://example.com/a12'
  }
]

module.exports = articles
