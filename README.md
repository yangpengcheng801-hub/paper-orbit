# Paper Orbit 论文智能阅读

一个文件夹，拷贝即用。使用 **npm 命令** 启动，无需 `.bat`。

```
paper-orbit/
├── package.json       ← 根目录命令入口
├── scripts/           ← 安装与启动脚本
├── backend/           ← Python FastAPI 后端
└── frontend/          ← React 前端
```

## 环境要求

- Python 3.10+
- Node.js 18+（含 npm）
- 大模型 API Key（百炼 / DeepSeek 等）

## 快速启动

```powershell
cd paper-orbit

# 1. 检查环境
npm run check

# 2. 安装根目录工具 + 前后端依赖（首次运行）
npm install
npm run setup

# 3. 编辑 backend/.env，填写 LLM_API_KEY

# 4. 一键启动前后端
npm run dev
```

浏览器打开：**http://127.0.0.1:5173**

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm run check` | 检查 Python / npm 是否安装 |
| `npm run setup` | 创建 venv、pip 安装、npm install |
| `npm run dev` | 同时启动后端 8000 + 前端 5173 |
| `npm run dev:backend` | 只启动后端 |
| `npm run dev:frontend` | 只启动前端 |

## 配置（backend/.env）

| 变量 | 说明 | 示例 |
|------|------|------|
| `LLM_BASE_URL` | 接口地址 | `https://dashscope.aliyuncs.com/compatible-mode/v1` |
| `LLM_API_KEY` | API 密钥 | 你的 Key |
| `LLM_MODEL_NAME` | 模型名 | `qwen-plus` |

路径均相对 **backend** 目录，换电脑无需改盘符。

## 拷贝给他人

- 复制整个 `paper-orbit` 文件夹
- 提供 `backend/.env.example`，让对方自行填写 Key
- 不必复制 `node_modules`、`.venv`、`backend/data` 下的运行时文件

## 生产构建（可选）

```bash
cd frontend
npm run build
```
