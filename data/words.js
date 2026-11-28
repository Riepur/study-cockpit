/**
 * 词库：四级词汇 + 软件英语
 * domain: 'cet4' | 'software'
 * 软件英语的例句优先采用技术文档中的原句表达
 */
const words = [
  // ---------- 四级词汇 ----------
  {
    id: 'c1', word: 'abandon', phonetic: '/əˈbændən/', pos: 'v.', meaning: '放弃；抛弃',
    example: 'He abandoned the plan after the first failure.',
    exampleCn: '第一次失败后他就放弃了这个计划。', domain: 'cet4', level: 1
  },
  {
    id: 'c2', word: 'absorb', phonetic: '/əbˈsɔːb/', pos: 'v.', meaning: '吸收；理解',
    example: 'It takes time to absorb new knowledge.',
    exampleCn: '吸收新知识需要时间。', domain: 'cet4', level: 1
  },
  {
    id: 'c3', word: 'abundant', phonetic: '/əˈbʌndənt/', pos: 'adj.', meaning: '丰富的；大量的',
    example: 'The region has abundant natural resources.',
    exampleCn: '该地区自然资源丰富。', domain: 'cet4', level: 2
  },
  {
    id: 'c4', word: 'accelerate', phonetic: '/əkˈseləreɪt/', pos: 'v.', meaning: '加速；促进',
    example: 'We need to accelerate the process.',
    exampleCn: '我们需要加快进程。', domain: 'cet4', level: 2
  },
  {
    id: 'c5', word: 'accurate', phonetic: '/ˈækjərət/', pos: 'adj.', meaning: '准确的；精确的',
    example: 'Please make sure the data is accurate.',
    exampleCn: '请确保数据准确。', domain: 'cet4', level: 1
  },
  {
    id: 'c6', word: 'adapt', phonetic: '/əˈdæpt/', pos: 'v.', meaning: '适应；改编',
    example: 'She quickly adapted to the new environment.',
    exampleCn: '她很快适应了新环境。', domain: 'cet4', level: 1
  },
  {
    id: 'c7', word: 'adequate', phonetic: '/ˈædɪkwət/', pos: 'adj.', meaning: '足够的；适当的',
    example: 'The training was not adequate for the job.',
    exampleCn: '这项培训不足以胜任这份工作。', domain: 'cet4', level: 2
  },
  {
    id: 'c8', word: 'alternative', phonetic: '/ɔːlˈtɜːnətɪv/', pos: 'n./adj.', meaning: '替代方案；可供替代的',
    example: 'Is there an alternative to this method?',
    exampleCn: '这个方法有替代方案吗？', domain: 'cet4', level: 2
  },
  {
    id: 'c9', word: 'anticipate', phonetic: '/ænˈtɪsɪpeɪt/', pos: 'v.', meaning: '预料；期望',
    example: 'We anticipate a rise in demand.',
    exampleCn: '我们预计需求会上升。', domain: 'cet4', level: 3
  },
  {
    id: 'c10', word: 'apparent', phonetic: '/əˈpærənt/', pos: 'adj.', meaning: '明显的；表面上的',
    example: 'It was apparent that he was nervous.',
    exampleCn: '很明显他很紧张。', domain: 'cet4', level: 2
  },
  {
    id: 'c11', word: 'approach', phonetic: '/əˈprəʊtʃ/', pos: 'n./v.', meaning: '方法；接近',
    example: 'This approach saves a lot of time.',
    exampleCn: '这种方法省了很多时间。', domain: 'cet4', level: 1
  },
  {
    id: 'c12', word: 'assess', phonetic: '/əˈses/', pos: 'v.', meaning: '评估；评定',
    example: 'We need to assess the risks first.',
    exampleCn: '我们需要先评估风险。', domain: 'cet4', level: 2
  },
  {
    id: 'c13', word: 'assume', phonetic: '/əˈsjuːm/', pos: 'v.', meaning: '假定；承担',
    example: "Don't assume everyone agrees with you.",
    exampleCn: '别假定所有人都同意你。', domain: 'cet4', level: 2
  },
  {
    id: 'c14', word: 'available', phonetic: '/əˈveɪləbl/', pos: 'adj.', meaning: '可获得的；有空的',
    example: 'The report is available online.',
    exampleCn: '报告可以在网上获取。', domain: 'cet4', level: 1
  },
  {
    id: 'c15', word: 'benefit', phonetic: '/ˈbenɪfɪt/', pos: 'n./v.', meaning: '益处；有益于',
    example: 'Regular exercise benefits your health.',
    exampleCn: '经常锻炼有益健康。', domain: 'cet4', level: 1
  },
  {
    id: 'c16', word: 'capacity', phonetic: '/kəˈpæsəti/', pos: 'n.', meaning: '能力；容量',
    example: 'The hall has a capacity of 500.',
    exampleCn: '这个大厅可容纳 500 人。', domain: 'cet4', level: 2
  },
  {
    id: 'c17', word: 'circumstance', phonetic: '/ˈsɜːkəmstəns/', pos: 'n.', meaning: '情况；环境',
    example: 'Under no circumstances should you give up.',
    exampleCn: '无论如何你都不应该放弃。', domain: 'cet4', level: 3
  },
  {
    id: 'c18', word: 'commit', phonetic: '/kəˈmɪt/', pos: 'v.', meaning: '承诺；犯（错误）',
    example: 'She committed herself to finishing the project.',
    exampleCn: '她承诺完成这个项目。', domain: 'cet4', level: 2
  },
  {
    id: 'c19', word: 'complex', phonetic: '/ˈkɒmpleks/', pos: 'adj.', meaning: '复杂的',
    example: 'The problem is more complex than it looks.',
    exampleCn: '这个问题比看上去复杂。', domain: 'cet4', level: 1
  },
  {
    id: 'c20', word: 'concentrate', phonetic: '/ˈkɒnsntreɪt/', pos: 'v.', meaning: '集中；专注',
    example: "I can't concentrate with the noise.",
    exampleCn: '这么吵我没法集中注意力。', domain: 'cet4', level: 1
  },
  {
    id: 'c21', word: 'confident', phonetic: '/ˈkɒnfɪdənt/', pos: 'adj.', meaning: '自信的；有把握的',
    example: 'He is confident about the result.',
    exampleCn: '他对结果很有信心。', domain: 'cet4', level: 1
  },
  {
    id: 'c22', word: 'consequence', phonetic: '/ˈkɒnsɪkwəns/', pos: 'n.', meaning: '后果；结果',
    example: 'Think about the consequences before acting.',
    exampleCn: '行动前先想想后果。', domain: 'cet4', level: 2
  },
  {
    id: 'c23', word: 'considerable', phonetic: '/kənˈsɪdərəbl/', pos: 'adj.', meaning: '相当大的；可观的',
    example: 'It took a considerable amount of time.',
    exampleCn: '这花了相当多的时间。', domain: 'cet4', level: 3
  },
  {
    id: 'c24', word: 'contribute', phonetic: '/kənˈtrɪbjuːt/', pos: 'v.', meaning: '贡献；促成',
    example: 'Everyone contributed to the success.',
    exampleCn: '每个人都为成功做出了贡献。', domain: 'cet4', level: 1
  },

  // ---------- 软件英语 ----------
  {
    id: 's1', word: 'deploy', phonetic: '/dɪˈplɔɪ/', pos: 'v.', meaning: '部署（发布到运行环境）',
    example: 'Deploy the service after the tests pass.',
    exampleCn: '测试通过后部署服务。', domain: 'software', level: 1
  },
  {
    id: 's2', word: 'dependency', phonetic: '/dɪˈpendənsi/', pos: 'n.', meaning: '依赖（包）',
    example: 'This dependency is no longer maintained.',
    exampleCn: '这个依赖已经不维护了。', domain: 'software', level: 1
  },
  {
    id: 's3', word: 'merge', phonetic: '/mɜːdʒ/', pos: 'v.', meaning: '合并',
    example: 'Merge the branch into main once approved.',
    exampleCn: '审批通过后把分支合并到主干。', domain: 'software', level: 1
  },
  {
    id: 's4', word: 'runtime', phonetic: '/ˈrʌntaɪm/', pos: 'n.', meaning: '运行时',
    example: 'The error only appears at runtime.',
    exampleCn: '这个错误只在运行时出现。', domain: 'software', level: 2
  },
  {
    id: 's5', word: 'repository', phonetic: '/rɪˈpɒzətri/', pos: 'n.', meaning: '代码仓库',
    example: 'Clone the repository and install dependencies.',
    exampleCn: '克隆仓库并安装依赖。', domain: 'software', level: 2
  },
  {
    id: 's6', word: 'commit', phonetic: '/kəˈmɪt/', pos: 'n./v.', meaning: '提交（记录）',
    example: 'Write a clear message for every commit.',
    exampleCn: '每次提交都写清楚的说明。', domain: 'software', level: 1
  },
  {
    id: 's7', word: 'branch', phonetic: '/brɑːntʃ/', pos: 'n.', meaning: '分支',
    example: 'Create a feature branch for each task.',
    exampleCn: '每个任务创建一个功能分支。', domain: 'software', level: 1
  },
  {
    id: 's8', word: 'conflict', phonetic: '/ˈkɒnflɪkt/', pos: 'n.', meaning: '冲突',
    example: 'Resolve the merge conflict before pushing.',
    exampleCn: '推送前先解决合并冲突。', domain: 'software', level: 2
  },
  {
    id: 's9', word: 'refactor', phonetic: '/riːˈfæktə/', pos: 'v.', meaning: '重构',
    example: 'Refactor the module before adding features.',
    exampleCn: '加功能前先重构这个模块。', domain: 'software', level: 2
  },
  {
    id: 's10', word: 'deprecated', phonetic: '/ˈdeprəkeɪtɪd/', pos: 'adj.', meaning: '已弃用的',
    example: 'This API is deprecated and will be removed.',
    exampleCn: '这个接口已弃用，将被移除。', domain: 'software', level: 2
  },
  {
    id: 's11', word: 'middleware', phonetic: '/ˈmɪdlweə/', pos: 'n.', meaning: '中间件',
    example: 'Auth is handled by a middleware.',
    exampleCn: '鉴权由中间件处理。', domain: 'software', level: 3
  },
  {
    id: 's12', word: 'framework', phonetic: '/ˈfreɪmwɜːk/', pos: 'n.', meaning: '框架',
    example: 'The framework handles routing for us.',
    exampleCn: '框架替我们处理路由。', domain: 'software', level: 1
  },
  {
    id: 's13', word: 'endpoint', phonetic: '/ˈendpɔɪnt/', pos: 'n.', meaning: '接口端点',
    example: 'The endpoint returns a list of users.',
    exampleCn: '该端点返回用户列表。', domain: 'software', level: 2
  },
  {
    id: 's14', word: 'payload', phonetic: '/ˈpeɪləʊd/', pos: 'n.', meaning: '载荷；请求体',
    example: 'The payload exceeds the size limit.',
    exampleCn: '请求体超过了大小限制。', domain: 'software', level: 3
  },
  {
    id: 's15', word: 'cache', phonetic: '/kæʃ/', pos: 'n./v.', meaning: '缓存',
    example: 'Cache the result to reduce latency.',
    exampleCn: '缓存结果以降低延迟。', domain: 'software', level: 2
  },
  {
    id: 's16', word: 'concurrency', phonetic: '/kənˈkʌrənsi/', pos: 'n.', meaning: '并发',
    example: 'High concurrency exposed the bug.',
    exampleCn: '高并发暴露了这个缺陷。', domain: 'software', level: 3
  },
  {
    id: 's17', word: 'latency', phonetic: '/ˈleɪtənsi/', pos: 'n.', meaning: '延迟',
    example: 'We need to cut the latency in half.',
    exampleCn: '我们需要把延迟减半。', domain: 'software', level: 3
  },
  {
    id: 's18', word: 'throughput', phonetic: '/ˈθruːpʊt/', pos: 'n.', meaning: '吞吐量',
    example: 'Batching improves throughput.',
    exampleCn: '批处理提升了吞吐量。', domain: 'software', level: 3
  },
  {
    id: 's19', word: 'index', phonetic: '/ˈɪndeks/', pos: 'n./v.', meaning: '索引',
    example: 'Add an index on the created_at column.',
    exampleCn: '给 created_at 列加索引。', domain: 'software', level: 2
  },
  {
    id: 's20', word: 'migration', phonetic: '/maɪˈɡreɪʃn/', pos: 'n.', meaning: '（数据）迁移',
    example: 'Run the migration before starting the app.',
    exampleCn: '启动应用前先执行迁移。', domain: 'software', level: 3
  },
  {
    id: 's21', word: 'compile', phonetic: '/kəmˈpaɪl/', pos: 'v.', meaning: '编译',
    example: 'Compile the project before running tests.',
    exampleCn: '运行测试前先编译项目。', domain: 'software', level: 1
  }
]

// 扩充词表：data/cet4.js 由公开四级词库生成
module.exports = words.concat(require('./cet4'))
