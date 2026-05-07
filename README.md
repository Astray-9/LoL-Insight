# 🏆 LoL-Insight：深度电竞数据感知引擎

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)
![RAG Architecture](https://img.shields.io/badge/Architecture-RAG-orange)
![LLM](https://img.shields.io/badge/Model-Qwen-cyan)

**LoL-Insight** 是一个专为英雄联盟电竞赛事（重点覆盖 LPL、LCK 赛区）打造的实时情报聚合与深度研报生成系统。

传统的庞大语言模型（LLM）在面对电竞领域时，常常存在**“信息滞后”**和**“数据幻觉”**（例如编造比赛结果或 BP 阵容）。本项目基于 **RAG（检索增强生成）** 架构，底层桥接 SearXNG 隐私搜索引擎与 Qwen（通义千问）模型，实现了真正的“所搜即所得”，为电竞数据分析提供精准的 AI 辅助。

---

## ✨ 核心架构与亮点 (Core Features)

* **🧠 混合检索增强 (RAG)**：打破大模型知识库的时间限制。系统会在后台实时抓取全网最新赛况、贴吧讨论与外网新闻，将清洗后的上下文喂给大模型进行深度阅读理解。
* **📡 专属情报局 (Discover)**：深度定制的前端信息流。后台利用 LLM 的 JSON Mode 能力，定时并发检索并渲染五大模块：`LPL 情报`、`LCK 动态`、`版本更新`、`战队数据`、`选手百科`。
* **🤖 极速分析引擎**：完美支持针对特定战队或选手的复杂多轮提问。无论是分析 T1 的近期 BP 战术侧重点，还是对比 Zeka 与 Gumayusi 在当前版本的数据表现，系统都能迅速给出带信源标注的研报。
* **🔒 纯本地化部署**：核心搜索引擎 SearXNG 采用 Docker 容器化本地部署，搭配反爬虫策略优化，确保高并发请求下的稳定性与隐私安全。

## 🛠️ 技术栈 (Tech Stack)

* **前端框架**：React / Next.js / TailwindCSS
* **后端服务**：Node.js API Routes
* **搜索爬虫**：SearXNG (Meta-search engine)
* **大语言模型**：Qwen (通义千问) 结合 JSON Mode 结构化输出
* **工程化**：Docker / Docker-Compose

## 🚀 极速本地部署 (Quick Start)

本项目已完全容器化，只需安装 Docker 环境即可一键启动：

```bash
# 1. 克隆项目到本地
git clone [https://github.com/你的用户名/LoL-Insight.git](https://github.com/你的用户名/LoL-Insight.git)
cd LoL-Insight

# 2. 编译并启动核心容器 (包含前端面板与 SearXNG 引擎)
docker-compose up -d --build