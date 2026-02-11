const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 职业数据库（优化版，包含技能和薪资信息）
const careers = [
  {
    id: 1,
    name: "前端开发工程师",
    description: "负责网站和Web应用的用户界面开发",
    skills: ["HTML/CSS", "JavaScript", "React/Vue/Angular", "响应式设计", "浏览器兼容性"],
    salary: "15-35k/月",
    tags: ["技术", "创意表达", "细节导向", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "喜欢视觉呈现、有审美、注重细节、对新技术敏感的人",
    prospects: "Web3.0、移动端发展推动需求增长"
  },
  {
    id: 2,
    name: "后端开发工程师",
    description: "负责服务器端逻辑、数据库和API开发",
    skills: ["Java/Python/Go", "数据库设计", "系统架构", "API开发", "性能优化"],
    salary: "18-40k/月",
    tags: ["技术", "逻辑分析", "系统思维", "与事物打交道", "高收入"],
    matchScore: 0,
    suitability: "逻辑思维强、喜欢解决问题、能承受压力、对系统设计感兴趣的人",
    prospects: "云计算、微服务架构趋势推动需求"
  },
  {
    id: 3,
    name: "数据分析师",
    description: "通过数据分析提供商业洞察和决策支持",
    skills: ["SQL", "Python/R", "数据可视化", "统计分析", "业务理解"],
    salary: "12-30k/月",
    tags: ["逻辑分析", "数据敏感", "稳定规律", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "细心、有耐心、喜欢从数据中发现规律、有商业嗅觉的人",
    prospects: "数据驱动决策时代核心岗位"
  },
  {
    id: 4,
    name: "产品经理",
    description: "负责产品规划、设计、开发和生命周期管理",
    skills: ["市场分析", "用户研究", "原型设计", "项目管理", "数据分析"],
    salary: "20-45k/月",
    tags: ["与人打交道", "创意表达", "商业思维", "领导力", "高收入潜力"],
    matchScore: 0,
    suitability: "善于沟通、有商业思维、喜欢协调资源、理解用户需求的人",
    prospects: "数字化转型推动产品创新需求"
  },
  {
    id: 5,
    name: "UI/UX设计师",
    description: "设计用户界面和用户体验，提升产品易用性",
    skills: ["Figma/Sketch", "用户研究", "交互设计", "视觉设计", "原型制作"],
    salary: "12-35k/月",
    tags: ["创意表达", "细节导向", "用户同理心", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "有审美、注重细节、理解用户心理、喜欢创新设计的人",
    prospects: "用户体验成为产品核心竞争力"
  },
  {
    id: 6,
    name: "人工智能工程师",
    description: "开发和应用机器学习、深度学习模型",
    skills: ["Python", "TensorFlow/PyTorch", "机器学习算法", "数据预处理", "模型优化"],
    salary: "25-60k/月",
    tags: ["技术", "逻辑分析", "数学基础", "研究能力", "高收入"],
    matchScore: 0,
    suitability: "数学基础好、喜欢研究、有耐心、对AI技术充满热情的人",
    prospects: "AI技术革命核心岗位，需求爆发式增长"
  },
  {
    id: 7,
    name: "市场营销专员",
    description: "策划和执行市场营销活动，提升品牌影响力",
    skills: ["市场策划", "内容创作", "社交媒体运营", "数据分析", "广告投放"],
    salary: "10-25k/月",
    tags: ["与人打交道", "创意表达", "沟通能力", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "外向、有创意、善于说服他人、对市场趋势敏感的人",
    prospects: "数字化营销、社交媒体营销带来新机遇"
  },
  {
    id: 8,
    name: "运维工程师",
    description: "负责系统部署、监控、维护和故障处理",
    skills: ["Linux系统", "Docker/K8s", "监控工具", "脚本编程", "网络知识"],
    salary: "15-35k/月",
    tags: ["技术", "问题解决", "稳定规律", "压力承受", "中等收入"],
    matchScore: 0,
    suitability: "细心、有责任心、能在压力下工作、喜欢系统稳定的人",
    prospects: "云计算、DevOps趋势推动需求"
  },
  {
    id: 9,
    name: "测试工程师",
    description: "确保软件质量，发现和报告缺陷",
    skills: ["测试用例设计", "自动化测试", "缺陷管理", "性能测试", "安全测试"],
    salary: "10-25k/月",
    tags: ["细节导向", "耐心", "逻辑分析", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "细心、有耐心、喜欢找问题、注重质量的人",
    prospects: "质量保障在敏捷开发中日益重要"
  },
  {
    id: 10,
    name: "技术销售工程师",
    description: "结合技术知识和销售技巧，推广技术产品",
    skills: ["技术讲解", "客户关系", "产品演示", "方案设计", "谈判技巧"],
    salary: "15-40k/月 + 提成",
    tags: ["与人打交道", "技术理解", "沟通能力", "高收入潜力", "灵活多变"],
    matchScore: 0,
    suitability: "技术理解能力强、善于沟通、目标导向、喜欢挑战的人",
    prospects: "技术产品复杂化需要懂技术的销售人员"
  },
  {
    id: 11,
    name: "人力资源专员",
    description: "负责招聘、培训、员工关系和企业文化建设",
    skills: ["招聘面试", "培训组织", "员工关系", "薪酬福利", "劳动法规"],
    salary: "8-20k/月",
    tags: ["与人打交道", "沟通能力", "稳定规律", "同理心", "中等收入"],
    matchScore: 0,
    suitability: "善于倾听、有同理心、喜欢帮助他人、注重公平的人",
    prospects: "人才成为企业核心竞争力"
  },
  {
    id: 12,
    name: "项目经理",
    description: "规划、执行和监控项目，确保按时按质交付",
    skills: ["项目规划", "风险管理", "团队协调", "进度控制", "沟通汇报"],
    salary: "18-40k/月",
    tags: ["与人打交道", "组织能力", "多任务处理", "领导力", "高收入潜力"],
    matchScore: 0,
    suitability: "组织能力强、善于协调、风险意识强、能在压力下工作的人",
    prospects: "项目管理专业化趋势明显"
  },
  {
    id: 13,
    name: "运营专员",
    description: "通过运营手段提升用户活跃和业务增长",
    skills: ["活动策划", "用户运营", "数据分析", "内容运营", "渠道管理"],
    salary: "10-25k/月",
    tags: ["与人打交道", "创意表达", "数据分析", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "创意丰富、数据分析能力强、理解用户、喜欢尝试新方法的人",
    prospects: "精细化运营成为增长关键"
  },
  {
    id: 14,
    name: "网络安全工程师",
    description: "保护系统和数据安全，防止网络攻击",
    skills: ["安全漏洞分析", "渗透测试", "安全防护", "加密技术", "安全合规"],
    salary: "20-50k/月",
    tags: ["技术", "逻辑分析", "细节导向", "与事物打交道", "高收入"],
    matchScore: 0,
    suitability: "好奇心强、喜欢研究、细心、有责任感、对安全敏感的人",
    prospects: "网络安全威胁增加推动需求"
  },
  {
    id: 15,
    name: "大数据工程师",
    description: "构建和维护大数据平台，处理海量数据",
    skills: ["Hadoop/Spark", "数据仓库", "ETL开发", "SQL/NoSQL", "分布式系统"],
    salary: "22-50k/月",
    tags: ["技术", "逻辑分析", "系统思维", "与事物打交道", "高收入"],
    matchScore: 0,
    suitability: "喜欢处理复杂问题、对海量数据感兴趣、有系统思维的人",
    prospects: "数据量爆发式增长推动需求"
  }
];

// 问题配置（优化版，10个细致问题）
const questions = [
  {
    id: 1,
    text: "你更喜欢与人互动还是与技术/事物打交道？",
    options: [
      { text: "非常喜欢与人互动，享受团队合作", value: "people_high" },
      { text: "偏向与人互动，但也能接受独立工作", value: "people_medium" },
      { text: "更喜欢与技术/事物打交道", value: "things_prefer" },
      { text: "两者平衡，根据任务需要切换", value: "balanced" }
    ],
    weight: 1.2
  },
  {
    id: 2,
    text: "你的思维方式更偏向逻辑分析还是创意表达？",
    options: [
      { text: "强逻辑分析，喜欢解决具体问题", value: "logic_high" },
      { text: "逻辑分析为主，也有一定创意", value: "logic_medium" },
      { text: "创意表达为主，逻辑分析为辅", value: "creative_medium" },
      { text: "强创意表达，喜欢想象和创新", value: "creative_high" }
    ],
    weight: 1.1
  },
  {
    id: 3,
    text: "你对技术学习和应用的兴趣程度如何？",
    options: [
      { text: "非常热爱，喜欢钻研新技术", value: "tech_high" },
      { text: "比较感兴趣，愿意学习", value: "tech_medium" },
      { text: "一般兴趣，能用就行", value: "tech_low" },
      { text: "不太感兴趣，尽量避免技术工作", value: "tech_avoid" }
    ],
    weight: 1.3
  },
  {
    id: 4,
    text: "你更喜欢稳定规律的工作节奏还是灵活多变的环境？",
    options: [
      { text: "非常喜欢稳定规律，讨厌突发变化", value: "stable_high" },
      { text: "偏向稳定，但能适应适度变化", value: "stable_medium" },
      { text: "喜欢一定灵活性，讨厌一成不变", value: "flexible_medium" },
      { text: "非常喜欢灵活多变，追求新鲜感", value: "flexible_high" }
    ],
    weight: 1.0
  },
  {
    id: 5,
    text: "你对细节的关注程度如何？",
    options: [
      { text: "极度注重细节，追求完美", value: "detail_high" },
      { text: "比较注重细节，但不过分苛求", value: "detail_medium" },
      { text: "更关注大局，细节可以妥协", value: "detail_low" },
      { text: "明显大局导向，讨厌琐碎细节", value: "detail_avoid" }
    ],
    weight: 1.0
  },
  {
    id: 6,
    text: "你的沟通和表达能力如何？",
    options: [
      { text: "非常善于沟通表达，喜欢说服他人", value: "comm_high" },
      { text: "沟通能力良好，能清晰表达", value: "comm_medium" },
      { text: "沟通能力一般，更擅长书面表达", value: "comm_low" },
      { text: "不太喜欢沟通，更喜欢独立工作", value: "comm_avoid" }
    ],
    weight: 1.1
  },
  {
    id: 7,
    text: "你对数据和分析的兴趣程度？",
    options: [
      { text: "非常喜欢数据分析，相信数据驱动", value: "data_high" },
      { text: "比较感兴趣，会使用数据分析", value: "data_medium" },
      { text: "一般兴趣，必要时才看数据", value: "data_low" },
      { text: "不太感兴趣，更依赖直觉和经验", value: "data_avoid" }
    ],
    weight: 1.1
  },
  {
    id: 8,
    text: "你希望工作的收入潜力如何？",
    options: [
      { text: "追求高收入，愿意承受高压", value: "income_high" },
      { text: "希望收入较高，但工作生活要平衡", value: "income_medium_high" },
      { text: "中等收入即可，更看重其他方面", value: "income_medium" },
      { text: "收入不是首要考虑因素", value: "income_low" }
    ],
    weight: 1.0
  },
  {
    id: 9,
    text: "你的学习能力和适应能力如何？",
    options: [
      { text: "学习能力极强，喜欢持续学习", value: "learn_high" },
      { text: "学习能力良好，能跟上变化", value: "learn_medium" },
      { text: "学习能力一般，偏好熟悉领域", value: "learn_low" },
      { text: "不太喜欢学习新东西", value: "learn_avoid" }
    ],
    weight: 1.0
  },
  {
    id: 10,
    text: "你更倾向于执行者还是领导者角色？",
    options: [
      { text: "明显领导者倾向，喜欢统筹协调", value: "leader_high" },
      { text: "有一定领导意愿，也能很好执行", value: "leader_medium" },
      { text: "偏向专业执行者，专注技术深度", value: "executor" },
      { text: "明确执行者，不喜欢管理职责", value: "executor_only" }
    ],
    weight: 1.0
  }
];

// 匹配规则：每个职业的标签与用户选择的对应关系
// 选项到标签的映射（优化匹配系统）
const optionTagMapping = {
  // 问题1：人 vs 事物
  "people_high": [["与人打交道", 2.0], ["沟通能力", 1.5], ["领导力", 1.2]],
  "people_medium": [["与人打交道", 1.5], ["沟通能力", 1.2]],
  "things_prefer": [["与事物打交道", 2.0], ["技术", 1.5], ["细节导向", 1.2]],
  "balanced": [["与人打交道", 1.0], ["与事物打交道", 1.0]],
  
  // 问题2：逻辑 vs 创意
  "logic_high": [["逻辑分析", 2.0], ["系统思维", 1.5], ["数学基础", 1.2]],
  "logic_medium": [["逻辑分析", 1.5], ["系统思维", 1.0]],
  "creative_medium": [["创意表达", 1.5], ["用户同理心", 1.2]],
  "creative_high": [["创意表达", 2.0], ["用户同理心", 1.5], ["灵活多变", 1.2]],
  
  // 问题3：技术兴趣
  "tech_high": [["技术", 2.0], ["学习能力", 1.5], ["研究能力", 1.2]],
  "tech_medium": [["技术", 1.5], ["学习能力", 1.0]],
  "tech_low": [["技术", 0.3]], // 轻微负相关
  "tech_avoid": [["技术", 0.1]], // 强负相关
  
  // 问题4：工作节奏
  "stable_high": [["稳定规律", 2.0], ["细节导向", 1.2]],
  "stable_medium": [["稳定规律", 1.5]],
  "flexible_medium": [["灵活多变", 1.5], ["创意表达", 1.0]],
  "flexible_high": [["灵活多变", 2.0], ["创意表达", 1.2], ["压力承受", 1.0]],
  
  // 问题5：细节关注
  "detail_high": [["细节导向", 2.0], ["耐心", 1.5]],
  "detail_medium": [["细节导向", 1.5]],
  "detail_low": [["细节导向", 0.5]], // 轻微负相关
  "detail_avoid": [["细节导向", 0.2]], // 强负相关
  
  // 问题6：沟通能力
  "comm_high": [["沟通能力", 2.0], ["与人打交道", 1.5], ["领导力", 1.2]],
  "comm_medium": [["沟通能力", 1.5], ["与人打交道", 1.0]],
  "comm_low": [["沟通能力", 0.5], ["与人打交道", 0.5]],
  "comm_avoid": [["沟通能力", 0.2], ["与人打交道", 0.2]],
  
  // 问题7：数据兴趣
  "data_high": [["逻辑分析", 1.8], ["数据敏感", 2.0], ["技术", 1.2]],
  "data_medium": [["逻辑分析", 1.2], ["数据敏感", 1.5]],
  "data_low": [["数据敏感", 0.5]],
  "data_avoid": [["数据敏感", 0.2]],
  
  // 问题8：收入期望
  "income_high": [["高收入", 2.0], ["高收入潜力", 1.8], ["压力承受", 1.5]],
  "income_medium_high": [["高收入", 1.5], ["高收入潜力", 1.5], ["中等收入", 0.5]],
  "income_medium": [["中等收入", 1.5], ["稳定规律", 1.0]],
  "income_low": [["中等收入", 1.0], ["稳定规律", 1.2]],
  
  // 问题9：学习能力
  "learn_high": [["学习能力", 2.0], ["研究能力", 1.5], ["灵活多变", 1.2]],
  "learn_medium": [["学习能力", 1.5]],
  "learn_low": [["学习能力", 0.7]],
  "learn_avoid": [["学习能力", 0.3]],
  
  // 问题10：领导倾向
  "leader_high": [["领导力", 2.0], ["与人打交道", 1.5], ["组织能力", 1.5]],
  "leader_medium": [["领导力", 1.5], ["与人打交道", 1.2]],
  "executor": [["技术", 1.2], ["与事物打交道", 1.2]],
  "executor_only": [["技术", 1.5], ["与事物打交道", 1.5], ["领导力", 0.3]]
};

// 计算匹配度（优化版）
function calculateMatchScore(userAnswers, career) {
  let totalScore = 0;
  const careerTags = career.tags;
  
  userAnswers.forEach((answer, index) => {
    const question = questions[index];
    const questionWeight = question.weight || 1.0;
    const tagMappings = optionTagMapping[answer];
    
    if (tagMappings) {
      tagMappings.forEach(([tag, weight]) => {
        if (careerTags.includes(tag)) {
          // 基础分 * 问题权重 * 标签权重
          const baseScore = 15; // 基础分值
          totalScore += baseScore * questionWeight * weight;
        } else {
          // 如果标签不在职业标签中，但权重很低（负相关），适当扣分
          if (weight < 0.5) {
            totalScore -= 5 * questionWeight * (1 - weight);
          }
        }
      });
    }
  });
  
  // 确保分数在合理范围内
  return Math.min(Math.max(Math.round(totalScore), 0), 100);
}

// API路由
app.get('/api/questions', (req, res) => {
  res.json(questions);
});

app.get('/api/careers', (req, res) => {
  res.json(careers);
});

app.post('/api/recommend', (req, res) => {
  const userAnswers = req.body.answers;
  
  if (!userAnswers || userAnswers.length !== questions.length) {
    return res.status(400).json({ error: '请回答所有问题' });
  }
  
  // 计算每个职业的匹配度
  const scoredCareers = careers.map(career => ({
    ...career,
    matchScore: calculateMatchScore(userAnswers, career)
  }));
  
  // 按匹配度排序，取前3名
  const recommendations = scoredCareers
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
  
  res.json({
    recommendations,
    userAnswers
  });
});

// 首页
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});