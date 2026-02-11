# 职业规划推荐系统

一个基于Node.js的智能职业规划推荐Web应用，通过10个细致问题分析用户偏好，推荐最匹配的3个职业。

## 功能特点

- **智能问卷**：10个维度的问题，全面评估职业偏好
- **精准匹配**：基于标签权重的匹配算法，推荐Top3职业
- **职业详情**：展示薪资范围、所需技能、发展前景
- **现代化UI**：响应式设计，美观易用的交互界面
- **一键部署**：支持Nginx反向代理，systemd服务管理

## 技术栈

- **后端**：Node.js + Express
- **前端**：HTML5 + CSS3 + JavaScript (ES6+)
- **代理**：Nginx反向代理
- **部署**：systemd服务管理，自动启动

## 项目结构

```
career-app/
├── package.json          # 项目依赖配置
├── server.js            # Node.js后端服务器
├── public/              # 前端静态文件
│   ├── index.html      # 主页面
│   ├── style.css       # 样式文件
│   └── app.js          # 前端交互逻辑
├── .gitignore          # Git忽略文件
└── README.md           # 项目说明
```

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 启动服务器
```bash
npm start
# 或使用开发模式
npm run dev
```

### 3. 访问应用
打开浏览器访问：http://localhost:3000

## 部署指南

### Nginx配置
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### systemd服务
```bash
# 创建服务文件 /etc/systemd/system/career-app.service
[Unit]
Description=Career Recommendation Web App
After=network.target

[Service]
Type=simple
User=your-user
WorkingDirectory=/path/to/career-app
ExecStart=/usr/bin/node server.js
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

启动服务：
```bash
sudo systemctl daemon-reload
sudo systemctl start career-app
sudo systemctl enable career-app
```

## 匹配算法

### 问题设计
10个维度的问题，每个问题4个选项，覆盖：
1. 工作性质偏好（人/事物）
2. 思维方式（逻辑/创意）
3. 技术兴趣程度
4. 工作节奏偏好
5. 细节关注度
6. 沟通表达能力
7. 数据分析兴趣
8. 收入期望
9. 学习适应能力
10. 角色倾向（执行/领导）

### 匹配机制
1. **标签映射**：每个问题选项映射到职业标签和权重
2. **加权计算**：`基础分 × 问题权重 × 标签权重`
3. **智能推荐**：按总分排序，推荐Top3职业

### 职业数据库
包含15个热门职业，每个职业包含：
- 职业名称和描述
- 所需技能列表（5个核心技能）
- 薪资范围（市场平均水平）
- 职业标签（5-6个匹配维度）
- 适合人群描述
- 发展前景分析

## 职业列表

1. **前端开发工程师** - 15-35k/月
2. **后端开发工程师** - 18-40k/月
3. **数据分析师** - 12-30k/月
4. **产品经理** - 20-45k/月
5. **UI/UX设计师** - 12-35k/月
6. **人工智能工程师** - 25-60k/月
7. **市场营销专员** - 10-25k/月
8. **运维工程师** - 15-35k/月
9. **测试工程师** - 10-25k/月
10. **技术销售工程师** - 15-40k/月 + 提成
11. **人力资源专员** - 8-20k/月
12. **项目经理** - 18-40k/月
13. **运营专员** - 10-25k/月
14. **网络安全工程师** - 20-50k/月
15. **大数据工程师** - 22-50k/月

## API接口

- `GET /api/questions` - 获取问题列表
- `GET /api/careers` - 获取职业列表
- `POST /api/recommend` - 提交答案获取推荐

## 贡献指南

1. Fork本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

## 许可证

本项目采用MIT许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

- 项目维护者：[bananafish1023](https://github.com/bananafish1023)
- 问题反馈：[创建Issue](https://github.com/bananafish1023/career-recommendation-app/issues)

---

**提示**：职业推荐仅供参考，实际职业选择请结合个人具体情况和市场变化。