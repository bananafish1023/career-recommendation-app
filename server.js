const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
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
    name: "移动应用开发工程师",
    description: "负责开发和维护相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "18-40k/月",
    tags: ["技术", "创意表达", "细节导向", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长技术、愿意从事创意表达工作的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 5,
    name: "全栈开发工程师",
    description: "负责开发和维护相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "20-45k/月",
    tags: ["技术", "逻辑分析", "系统思维", "与事物打交道", "高收入"],
    matchScore: 0,
    suitability: "适合注重技术、能够逻辑分析的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 6,
    name: "DevOps工程师",
    description: "负责设计和管理相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "20-45k/月",
    tags: ["技术", "问题解决", "稳定规律", "压力承受", "高收入"],
    matchScore: 0,
    suitability: "适合擅长技术、愿意从事问题解决工作的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 7,
    name: "区块链开发工程师",
    description: "负责开发和维护相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "25-60k/月",
    tags: ["技术", "逻辑分析", "研究能力", "与事物打交道", "高收入"],
    matchScore: 0,
    suitability: "适合注重技术、能够逻辑分析的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 8,
    name: "云计算工程师",
    description: "负责设计和管理相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "22-50k/月",
    tags: ["技术", "系统思维", "学习能力", "与事物打交道", "高收入"],
    matchScore: 0,
    suitability: "适合注重技术、能够系统思维的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 9,
    name: "嵌入式软件工程师",
    description: "负责设计和管理相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "18-40k/月",
    tags: ["技术", "逻辑分析", "细节导向", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢技术、逻辑分析的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 10,
    name: "游戏开发工程师",
    description: "负责开发和维护相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "15-40k/月",
    tags: ["技术", "创意表达", "逻辑分析", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合注重技术、能够创意表达的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 11,
    name: "算法工程师",
    description: "负责设计和管理相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "25-60k/月",
    tags: ["技术", "逻辑分析", "数学基础", "研究能力", "高收入"],
    matchScore: 0,
    suitability: "适合喜欢技术、逻辑分析的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 12,
    name: "自然语言处理工程师",
    description: "负责设计和管理相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "25-60k/月",
    tags: ["技术", "逻辑分析", "研究能力", "与事物打交道", "高收入"],
    matchScore: 0,
    suitability: "适合喜欢技术、逻辑分析的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 13,
    name: "计算机视觉工程师",
    description: "负责设计和管理相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "25-60k/月",
    tags: ["技术", "逻辑分析", "数学基础", "研究能力", "高收入"],
    matchScore: 0,
    suitability: "适合喜欢技术、逻辑分析的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 14,
    name: "物联网工程师",
    description: "负责设计和管理相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "18-40k/月",
    tags: ["技术", "系统思维", "问题解决", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长技术、愿意从事系统思维工作的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 15,
    name: "AR/VR开发工程师",
    description: "负责开发和维护相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "20-45k/月",
    tags: ["技术", "创意表达", "逻辑分析", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长技术、愿意从事创意表达工作的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 16,
    name: "软件架构师",
    description: "负责设计和管理相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "30-70k/月",
    tags: ["技术", "系统思维", "逻辑分析", "领导力", "高收入"],
    matchScore: 0,
    suitability: "适合喜欢技术、系统思维的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 17,
    name: "技术总监",
    description: "负责设计和管理相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "40-100k/月",
    tags: ["技术", "领导力", "组织能力", "与人打交道", "高收入"],
    matchScore: 0,
    suitability: "适合擅长技术、愿意从事领导力工作的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 18,
    name: "CTO",
    description: "负责设计和管理相关系统",
    skills: ["编程语言", "系统设计", "问题解决", "团队协作", "持续学习"],
    salary: "50-150k/月",
    tags: ["领导力", "商业思维", "组织能力", "与人打交道", "高收入"],
    matchScore: 0,
    suitability: "适合擅长领导力、愿意从事商业思维工作的人",
    prospects: "数字化转型推动行业持续增长"
  },
  {
    id: 19,
    name: "投资银行分析师",
    description: "在金融领域从事分析和研究工作",
    skills: ["数据分析", "风险评估", "沟通能力", "市场洞察", "法规知识"],
    salary: "25-60k/月",
    tags: ["逻辑分析", "数据敏感", "压力承受", "与人打交道", "高收入"],
    matchScore: 0,
    suitability: "适合具备逻辑分析能力、对数据敏感感兴趣的人",
    prospects: "金融科技发展带来新的机遇"
  },
  {
    id: 20,
    name: "风险管理师",
    description: "在金融领域从事管理和服务工作",
    skills: ["数据分析", "风险评估", "沟通能力", "市场洞察", "法规知识"],
    salary: "20-45k/月",
    tags: ["逻辑分析", "数据敏感", "稳定规律", "细节导向", "中等收入"],
    matchScore: 0,
    suitability: "适合注重逻辑分析、能够数据敏感的人",
    prospects: "金融科技发展带来新的机遇"
  },
  {
    id: 21,
    name: "财务分析师",
    description: "在金融领域从事分析和研究工作",
    skills: ["数据分析", "风险评估", "沟通能力", "市场洞察", "法规知识"],
    salary: "15-35k/月",
    tags: ["逻辑分析", "数据敏感", "稳定规律", "细节导向", "中等收入"],
    matchScore: 0,
    suitability: "适合具备逻辑分析能力、对数据敏感感兴趣的人",
    prospects: "金融科技发展带来新的机遇"
  },
  {
    id: 22,
    name: "审计师",
    description: "在金融领域从事管理和服务工作",
    skills: ["数据分析", "风险评估", "沟通能力", "市场洞察", "法规知识"],
    salary: "12-30k/月",
    tags: ["逻辑分析", "细节导向", "稳定规律", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合具备逻辑分析能力、对细节导向感兴趣的人",
    prospects: "金融科技发展带来新的机遇"
  },
  {
    id: 23,
    name: "税务顾问",
    description: "在金融领域从事管理和服务工作",
    skills: ["数据分析", "风险评估", "沟通能力", "市场洞察", "法规知识"],
    salary: "15-35k/月",
    tags: ["逻辑分析", "沟通能力", "稳定规律", "与人打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合注重逻辑分析、能够沟通能力的人",
    prospects: "金融科技发展带来新的机遇"
  },
  {
    id: 24,
    name: "基金经理",
    description: "在金融领域从事管理和服务工作",
    skills: ["数据分析", "风险评估", "沟通能力", "市场洞察", "法规知识"],
    salary: "30-100k/月",
    tags: ["逻辑分析", "压力承受", "领导力", "与人打交道", "高收入"],
    matchScore: 0,
    suitability: "适合注重逻辑分析、能够压力承受的人",
    prospects: "金融科技发展带来新的机遇"
  },
  {
    id: 25,
    name: "证券分析师",
    description: "在金融领域从事分析和研究工作",
    skills: ["数据分析", "风险评估", "沟通能力", "市场洞察", "法规知识"],
    salary: "20-50k/月",
    tags: ["逻辑分析", "数据敏感", "研究能力", "与人打交道", "高收入"],
    matchScore: 0,
    suitability: "适合擅长逻辑分析、愿意从事数据敏感工作的人",
    prospects: "金融科技发展带来新的机遇"
  },
  {
    id: 26,
    name: "保险精算师",
    description: "在金融领域从事管理和服务工作",
    skills: ["数据分析", "风险评估", "沟通能力", "市场洞察", "法规知识"],
    salary: "25-60k/月",
    tags: ["逻辑分析", "数学基础", "数据敏感", "稳定规律", "高收入"],
    matchScore: 0,
    suitability: "适合具备逻辑分析能力、对数学基础感兴趣的人",
    prospects: "金融科技发展带来新的机遇"
  },
  {
    id: 27,
    name: "银行客户经理",
    description: "在金融领域从事管理和服务工作",
    skills: ["数据分析", "风险评估", "沟通能力", "市场洞察", "法规知识"],
    salary: "10-25k/月 + 提成",
    tags: ["沟通能力", "与人打交道", "压力承受", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长沟通能力、愿意从事与人打交道工作的人",
    prospects: "金融科技发展带来新的机遇"
  },
  {
    id: 28,
    name: "理财规划师",
    description: "在金融领域从事管理和服务工作",
    skills: ["数据分析", "风险评估", "沟通能力", "市场洞察", "法规知识"],
    salary: "12-30k/月 + 提成",
    tags: ["沟通能力", "与人打交道", "逻辑分析", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长沟通能力、愿意从事与人打交道工作的人",
    prospects: "金融科技发展带来新的机遇"
  },
  {
    id: 29,
    name: "临床医生",
    description: "在医疗健康领域提供专业服务",
    skills: ["专业知识", "操作技能", "沟通能力", "应急处理", "耐心细心"],
    salary: "20-60k/月",
    tags: ["与人打交道", "细节导向", "压力承受", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢与人打交道、细节导向的人",
    prospects: "大健康产业前景广阔"
  },
  {
    id: 30,
    name: "护士",
    description: "在医疗健康领域提供技术支持",
    skills: ["专业知识", "操作技能", "沟通能力", "应急处理", "耐心细心"],
    salary: "10-25k/月",
    tags: ["与人打交道", "同理心", "压力承受", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长与人打交道、愿意从事同理心工作的人",
    prospects: "大健康产业前景广阔"
  },
  {
    id: 31,
    name: "药剂师",
    description: "在医疗健康领域提供专业服务",
    skills: ["专业知识", "操作技能", "沟通能力", "应急处理", "耐心细心"],
    salary: "15-35k/月",
    tags: ["细节导向", "稳定规律", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合具备细节导向能力、对稳定规律感兴趣的人",
    prospects: "大健康产业前景广阔"
  },
  {
    id: 32,
    name: "医学研究员",
    description: "在医疗健康领域提供技术支持",
    skills: ["专业知识", "操作技能", "沟通能力", "应急处理", "耐心细心"],
    salary: "20-50k/月",
    tags: ["研究能力", "逻辑分析", "细节导向", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合注重研究能力、能够逻辑分析的人",
    prospects: "大健康产业前景广阔"
  },
  {
    id: 33,
    name: "医疗器械工程师",
    description: "在医疗健康领域提供专业服务",
    skills: ["专业知识", "操作技能", "沟通能力", "应急处理", "耐心细心"],
    salary: "18-40k/月",
    tags: ["技术", "逻辑分析", "细节导向", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合注重技术、能够逻辑分析的人",
    prospects: "大健康产业前景广阔"
  },
  {
    id: 34,
    name: "公共卫生专家",
    description: "在医疗健康领域提供技术支持",
    skills: ["专业知识", "操作技能", "沟通能力", "应急处理", "耐心细心"],
    salary: "15-35k/月",
    tags: ["与人打交道", "逻辑分析", "组织能力", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长与人打交道、愿意从事逻辑分析工作的人",
    prospects: "大健康产业前景广阔"
  },
  {
    id: 35,
    name: "心理咨询师",
    description: "在医疗健康领域提供专业服务",
    skills: ["专业知识", "操作技能", "沟通能力", "应急处理", "耐心细心"],
    salary: "15-40k/月",
    tags: ["与人打交道", "同理心", "沟通能力", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合注重与人打交道、能够同理心的人",
    prospects: "大健康产业前景广阔"
  },
  {
    id: 36,
    name: "营养师",
    description: "在医疗健康领域提供专业服务",
    skills: ["专业知识", "操作技能", "沟通能力", "应急处理", "耐心细心"],
    salary: "12-30k/月",
    tags: ["与人打交道", "逻辑分析", "沟通能力", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合注重与人打交道、能够逻辑分析的人",
    prospects: "大健康产业前景广阔"
  },
  {
    id: 37,
    name: "康复治疗师",
    description: "在医疗健康领域提供专业服务",
    skills: ["专业知识", "操作技能", "沟通能力", "应急处理", "耐心细心"],
    salary: "12-30k/月",
    tags: ["与人打交道", "同理心", "沟通能力", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢与人打交道、同理心的人",
    prospects: "大健康产业前景广阔"
  },
  {
    id: 38,
    name: "大学教师",
    description: "在教育领域从事教学工作",
    skills: ["教学技巧", "沟通能力", "课程设计", "学生管理", "知识更新"],
    salary: "15-40k/月",
    tags: ["与人打交道", "沟通能力", "研究能力", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长与人打交道、愿意从事沟通能力工作的人",
    prospects: "终身学习趋势推动需求增长"
  },
  {
    id: 39,
    name: "中小学教师",
    description: "在教育领域从事教学工作",
    skills: ["教学技巧", "沟通能力", "课程设计", "学生管理", "知识更新"],
    salary: "10-25k/月",
    tags: ["与人打交道", "沟通能力", "耐心", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢与人打交道、沟通能力的人",
    prospects: "终身学习趋势推动需求增长"
  },
  {
    id: 40,
    name: "教育培训师",
    description: "在教育领域从事教育服务工作",
    skills: ["教学技巧", "沟通能力", "课程设计", "学生管理", "知识更新"],
    salary: "12-30k/月",
    tags: ["与人打交道", "沟通能力", "创意表达", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合注重与人打交道、能够沟通能力的人",
    prospects: "终身学习趋势推动需求增长"
  },
  {
    id: 41,
    name: "教育产品经理",
    description: "在教育领域从事教育服务工作",
    skills: ["教学技巧", "沟通能力", "课程设计", "学生管理", "知识更新"],
    salary: "20-45k/月",
    tags: ["与人打交道", "创意表达", "商业思维", "领导力", "中等收入"],
    matchScore: 0,
    suitability: "适合注重与人打交道、能够创意表达的人",
    prospects: "终身学习趋势推动需求增长"
  },
  {
    id: 42,
    name: "留学顾问",
    description: "在教育领域从事教育服务工作",
    skills: ["教学技巧", "沟通能力", "课程设计", "学生管理", "知识更新"],
    salary: "10-25k/月 + 提成",
    tags: ["沟通能力", "与人打交道", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢沟通能力、与人打交道的人",
    prospects: "终身学习趋势推动需求增长"
  },
  {
    id: 43,
    name: "学术研究员",
    description: "在教育领域从事教育服务工作",
    skills: ["教学技巧", "沟通能力", "课程设计", "学生管理", "知识更新"],
    salary: "15-35k/月",
    tags: ["研究能力", "逻辑分析", "细节导向", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合注重研究能力、能够逻辑分析的人",
    prospects: "终身学习趋势推动需求增长"
  },
  {
    id: 44,
    name: "图书馆员",
    description: "在教育领域从事教育服务工作",
    skills: ["教学技巧", "沟通能力", "课程设计", "学生管理", "知识更新"],
    salary: "8-20k/月",
    tags: ["细节导向", "稳定规律", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合注重细节导向、能够稳定规律的人",
    prospects: "终身学习趋势推动需求增长"
  },
  {
    id: 45,
    name: "教育技术专家",
    description: "在教育领域从事教育服务工作",
    skills: ["教学技巧", "沟通能力", "课程设计", "学生管理", "知识更新"],
    salary: "18-40k/月",
    tags: ["技术", "逻辑分析", "与人打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长技术、愿意从事逻辑分析工作的人",
    prospects: "终身学习趋势推动需求增长"
  },
  {
    id: 46,
    name: "平面设计师",
    description: "在艺术设计领域从事设计创作工作",
    skills: ["创意设计", "审美能力", "软件操作", "客户沟通", "市场趋势"],
    salary: "10-25k/月",
    tags: ["创意表达", "细节导向", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长创意表达、愿意从事细节导向工作的人",
    prospects: "创意经济日益重要"
  },
  {
    id: 47,
    name: "室内设计师",
    description: "在艺术设计领域从事设计创作工作",
    skills: ["创意设计", "审美能力", "软件操作", "客户沟通", "市场趋势"],
    salary: "12-30k/月",
    tags: ["创意表达", "细节导向", "与人打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢创意表达、细节导向的人",
    prospects: "创意经济日益重要"
  },
  {
    id: 48,
    name: "摄影师",
    description: "在艺术设计领域从事艺术表现工作",
    skills: ["创意设计", "审美能力", "软件操作", "客户沟通", "市场趋势"],
    salary: "10-30k/月",
    tags: ["创意表达", "细节导向", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合注重创意表达、能够细节导向的人",
    prospects: "创意经济日益重要"
  },
  {
    id: 49,
    name: "视频剪辑师",
    description: "在艺术设计领域从事艺术表现工作",
    skills: ["创意设计", "审美能力", "软件操作", "客户沟通", "市场趋势"],
    salary: "10-25k/月",
    tags: ["创意表达", "细节导向", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合具备创意表达能力、对细节导向感兴趣的人",
    prospects: "创意经济日益重要"
  },
  {
    id: 50,
    name: "音乐制作人",
    description: "在艺术设计领域从事艺术表现工作",
    skills: ["创意设计", "审美能力", "软件操作", "客户沟通", "市场趋势"],
    salary: "15-40k/月",
    tags: ["创意表达", "细节导向", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长创意表达、愿意从事细节导向工作的人",
    prospects: "创意经济日益重要"
  },
  {
    id: 51,
    name: "作家/编剧",
    description: "在艺术设计领域从事艺术表现工作",
    skills: ["创意设计", "审美能力", "软件操作", "客户沟通", "市场趋势"],
    salary: "10-30k/月",
    tags: ["创意表达", "细节导向", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长创意表达、愿意从事细节导向工作的人",
    prospects: "创意经济日益重要"
  },
  {
    id: 52,
    name: "舞蹈演员",
    description: "在艺术设计领域从事艺术表现工作",
    skills: ["创意设计", "审美能力", "软件操作", "客户沟通", "市场趋势"],
    salary: "8-25k/月",
    tags: ["创意表达", "灵活多变", "压力承受", "中等收入"],
    matchScore: 0,
    suitability: "适合具备创意表达能力、对灵活多变感兴趣的人",
    prospects: "创意经济日益重要"
  },
  {
    id: 53,
    name: "艺术策展人",
    description: "在艺术设计领域从事艺术表现工作",
    skills: ["创意设计", "审美能力", "软件操作", "客户沟通", "市场趋势"],
    salary: "15-35k/月",
    tags: ["创意表达", "与人打交道", "组织能力", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢创意表达、与人打交道的人",
    prospects: "创意经济日益重要"
  },
  {
    id: 54,
    name: "建筑师",
    description: "在艺术设计领域从事艺术表现工作",
    skills: ["创意设计", "审美能力", "软件操作", "客户沟通", "市场趋势"],
    salary: "20-50k/月",
    tags: ["创意表达", "逻辑分析", "细节导向", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长创意表达、愿意从事逻辑分析工作的人",
    prospects: "创意经济日益重要"
  },
  {
    id: 55,
    name: "机械工程师",
    description: "在工程领域从事工程设计和技术开发工作",
    skills: ["专业计算", "设计软件", "项目管理", "质量控制", "团队协作"],
    salary: "15-35k/月",
    tags: ["逻辑分析", "细节导向", "与事物打交道", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合注重逻辑分析、能够细节导向的人",
    prospects: "基础设施建设持续推进"
  },
  {
    id: 56,
    name: "电气工程师",
    description: "在工程领域从事工程设计和技术开发工作",
    skills: ["专业计算", "设计软件", "项目管理", "质量控制", "团队协作"],
    salary: "15-35k/月",
    tags: ["逻辑分析", "细节导向", "与事物打交道", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合注重逻辑分析、能够细节导向的人",
    prospects: "基础设施建设持续推进"
  },
  {
    id: 57,
    name: "土木工程师",
    description: "在工程领域从事工程设计和技术开发工作",
    skills: ["专业计算", "设计软件", "项目管理", "质量控制", "团队协作"],
    salary: "15-35k/月",
    tags: ["逻辑分析", "细节导向", "与事物打交道", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合注重逻辑分析、能够细节导向的人",
    prospects: "基础设施建设持续推进"
  },
  {
    id: 58,
    name: "化学工程师",
    description: "在工程领域从事工程设计和技术开发工作",
    skills: ["专业计算", "设计软件", "项目管理", "质量控制", "团队协作"],
    salary: "15-35k/月",
    tags: ["逻辑分析", "细节导向", "与事物打交道", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合注重逻辑分析、能够细节导向的人",
    prospects: "基础设施建设持续推进"
  },
  {
    id: 59,
    name: "环境工程师",
    description: "在工程领域从事工程设计和技术开发工作",
    skills: ["专业计算", "设计软件", "项目管理", "质量控制", "团队协作"],
    salary: "15-35k/月",
    tags: ["逻辑分析", "细节导向", "与事物打交道", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长逻辑分析、愿意从事细节导向工作的人",
    prospects: "基础设施建设持续推进"
  },
  {
    id: 60,
    name: "工业工程师",
    description: "在工程领域从事工程设计和技术开发工作",
    skills: ["专业计算", "设计软件", "项目管理", "质量控制", "团队协作"],
    salary: "15-35k/月",
    tags: ["逻辑分析", "系统思维", "与人打交道", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长逻辑分析、愿意从事系统思维工作的人",
    prospects: "基础设施建设持续推进"
  },
  {
    id: 61,
    name: "汽车工程师",
    description: "在工程领域从事工程设计和技术开发工作",
    skills: ["专业计算", "设计软件", "项目管理", "质量控制", "团队协作"],
    salary: "18-40k/月",
    tags: ["逻辑分析", "细节导向", "与事物打交道", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长逻辑分析、愿意从事细节导向工作的人",
    prospects: "基础设施建设持续推进"
  },
  {
    id: 62,
    name: "航空航天工程师",
    description: "在工程领域从事工程设计和技术开发工作",
    skills: ["专业计算", "设计软件", "项目管理", "质量控制", "团队协作"],
    salary: "20-50k/月",
    tags: ["逻辑分析", "系统思维", "细节导向", "与事物打交道", "高收入"],
    matchScore: 0,
    suitability: "适合具备逻辑分析能力、对系统思维感兴趣的人",
    prospects: "基础设施建设持续推进"
  },
  {
    id: 63,
    name: "酒店经理",
    description: "在服务行业提供管理服务",
    skills: ["客户沟通", "问题解决", "团队协作", "应急处理", "服务意识"],
    salary: "15-35k/月",
    tags: ["与人打交道", "组织能力", "沟通能力", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢与人打交道、组织能力的人",
    prospects: "消费升级带动服务业发展"
  },
  {
    id: 64,
    name: "餐厅经理",
    description: "在服务行业提供管理服务",
    skills: ["客户沟通", "问题解决", "团队协作", "应急处理", "服务意识"],
    salary: "12-30k/月",
    tags: ["与人打交道", "组织能力", "沟通能力", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢与人打交道、组织能力的人",
    prospects: "消费升级带动服务业发展"
  },
  {
    id: 65,
    name: "客户服务专员",
    description: "在服务行业提供客户服务",
    skills: ["客户沟通", "问题解决", "团队协作", "应急处理", "服务意识"],
    salary: "8-18k/月",
    tags: ["与人打交道", "沟通能力", "耐心", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合注重与人打交道、能够沟通能力的人",
    prospects: "消费升级带动服务业发展"
  },
  {
    id: 66,
    name: "销售代表",
    description: "在服务行业提供客户服务",
    skills: ["客户沟通", "问题解决", "团队协作", "应急处理", "服务意识"],
    salary: "10-25k/月 + 提成",
    tags: ["与人打交道", "沟通能力", "压力承受", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长与人打交道、愿意从事沟通能力工作的人",
    prospects: "消费升级带动服务业发展"
  },
  {
    id: 67,
    name: "导游",
    description: "在服务行业提供客户服务",
    skills: ["客户沟通", "问题解决", "团队协作", "应急处理", "服务意识"],
    salary: "8-20k/月 + 小费",
    tags: ["与人打交道", "沟通能力", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合注重与人打交道、能够沟通能力的人",
    prospects: "消费升级带动服务业发展"
  },
  {
    id: 68,
    name: "空乘人员",
    description: "在服务行业提供客户服务",
    skills: ["客户沟通", "问题解决", "团队协作", "应急处理", "服务意识"],
    salary: "10-25k/月",
    tags: ["与人打交道", "沟通能力", "压力承受", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢与人打交道、沟通能力的人",
    prospects: "消费升级带动服务业发展"
  },
  {
    id: 69,
    name: "物业管理",
    description: "在服务行业提供客户服务",
    skills: ["客户沟通", "问题解决", "团队协作", "应急处理", "服务意识"],
    salary: "10-25k/月",
    tags: ["与人打交道", "组织能力", "沟通能力", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢与人打交道、组织能力的人",
    prospects: "消费升级带动服务业发展"
  },
  {
    id: 70,
    name: "活动策划",
    description: "在服务行业提供客户服务",
    skills: ["客户沟通", "问题解决", "团队协作", "应急处理", "服务意识"],
    salary: "12-30k/月",
    tags: ["与人打交道", "创意表达", "组织能力", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合注重与人打交道、能够创意表达的人",
    prospects: "消费升级带动服务业发展"
  },
  {
    id: 71,
    name: "无人机飞手",
    description: "从事无人机飞手这一特殊领域的专业工作",
    skills: ["专业技能", "专注力", "持续学习", "客户服务", "行业知识"],
    salary: "12-30k/月",
    tags: ["技术", "细节导向", "灵活多变", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长技术、愿意从事细节导向工作的人",
    prospects: "新兴领域发展潜力巨大"
  },
  {
    id: 72,
    name: "宠物美容师",
    description: "从事宠物美容师这一特殊领域的专业工作",
    skills: ["专业技能", "专注力", "持续学习", "客户服务", "行业知识"],
    salary: "8-20k/月",
    tags: ["与事物打交道", "细节导向", "创意表达", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合喜欢与事物打交道、细节导向的人",
    prospects: "新兴领域发展潜力巨大"
  },
  {
    id: 73,
    name: "电竞选手",
    description: "从事电竞选手这一特殊领域的专业工作",
    skills: ["专业技能", "专注力", "持续学习", "客户服务", "行业知识"],
    salary: "15-50k/月",
    tags: ["技术", "压力承受", "灵活多变", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合注重技术、能够压力承受的人",
    prospects: "新兴领域发展潜力巨大"
  },
  {
    id: 74,
    name: "调香师",
    description: "从事调香师这一特殊领域的专业工作",
    skills: ["专业技能", "专注力", "持续学习", "客户服务", "行业知识"],
    salary: "15-40k/月",
    tags: ["创意表达", "细节导向", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长创意表达、愿意从事细节导向工作的人",
    prospects: "新兴领域发展潜力巨大"
  },
  {
    id: 75,
    name: "私人厨师",
    description: "从事私人厨师这一特殊领域的专业工作",
    skills: ["专业技能", "专注力", "持续学习", "客户服务", "行业知识"],
    salary: "15-40k/月",
    tags: ["创意表达", "细节导向", "灵活多变", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合注重创意表达、能够细节导向的人",
    prospects: "新兴领域发展潜力巨大"
  },
  {
    id: 76,
    name: "潜水教练",
    description: "从事潜水教练这一特殊领域的专业工作",
    skills: ["专业技能", "专注力", "持续学习", "客户服务", "行业知识"],
    salary: "10-30k/月",
    tags: ["与人打交道", "沟通能力", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合擅长与人打交道、愿意从事沟通能力工作的人",
    prospects: "新兴领域发展潜力巨大"
  },
  {
    id: 77,
    name: "艺术品修复师",
    description: "从事艺术品修复师这一特殊领域的专业工作",
    skills: ["专业技能", "专注力", "持续学习", "客户服务", "行业知识"],
    salary: "15-35k/月",
    tags: ["细节导向", "耐心", "与事物打交道", "中等收入"],
    matchScore: 0,
    suitability: "适合注重细节导向、能够耐心的人",
    prospects: "新兴领域发展潜力巨大"
  },
  {
    id: 78,
    name: "园艺师",
    description: "从事园艺师这一特殊领域的专业工作",
    skills: ["专业技能", "专注力", "持续学习", "客户服务", "行业知识"],
    salary: "10-25k/月",
    tags: ["与事物打交道", "创意表达", "灵活多变", "中等收入"],
    matchScore: 0,
    suitability: "适合注重与事物打交道、能够创意表达的人",
    prospects: "新兴领域发展潜力巨大"
  },
  {
    id: 79,
    name: "茶叶品鉴师",
    description: "从事茶叶品鉴师这一特殊领域的专业工作",
    skills: ["专业技能", "专注力", "持续学习", "客户服务", "行业知识"],
    salary: "12-30k/月",
    tags: ["细节导向", "与事物打交道", "稳定规律", "中等收入"],
    matchScore: 0,
    suitability: "适合注重细节导向、能够与事物打交道的人",
    prospects: "新兴领域发展潜力巨大"
  },
  {
    id: 80,
    name: "区块链分析师",
    description: "从事区块链分析师这一特殊领域的专业工作",
    skills: ["专业技能", "专注力", "持续学习", "客户服务", "行业知识"],
    salary: "25-60k/月",
    tags: ["技术", "逻辑分析", "研究能力", "与事物打交道", "高收入"],
    matchScore: 0,
    suitability: "适合注重技术、能够逻辑分析的人",
    prospects: "新兴领域发展潜力巨大"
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
  },
  {
    id: 11,
    text: "你更喜欢室内工作还是户外工作环境？",
    options: [
      { text: "非常喜欢室内办公室工作", value: "indoor_high" },
      { text: "偏向室内，但能接受偶尔户外", value: "indoor_medium" },
      { text: "喜欢户外工作，接触自然环境", value: "outdoor" },
      { text: "室内外混合，根据工作需求", value: "mixed" }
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
  "executor_only": [["技术", 1.5], ["与事物打交道", 1.5], ["领导力", 0.3]],
  
  // 问题11：工作环境偏好
  "indoor_high": [["稳定规律", 1.5], ["细节导向", 1.2]],
  "indoor_medium": [["稳定规律", 1.2]],
  "outdoor": [["灵活多变", 1.5], ["与人打交道", 1.2]],
  "mixed": [["稳定规律", 0.8], ["灵活多变", 0.8]]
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