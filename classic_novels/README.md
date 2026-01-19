# Classic Novels Online (四大名著在线阅读)

这是一个基于 Next.js 的现代化阅读应用，设计美观，部署简单。

## 功能特点
- 🎨 **精美设计**: 融合中国传统水默画风格与现代 Glassmorphism UI。
- 📱 **响应式**: 完美支持手机、平板和桌面端。
- 🚀 **高性能**: 基于 Next.js App Router 构建。
- 🐳 **易部署**: 提供 Docker Compose 一键部署。

## 快速开始

### 本地开发
1. 安装依赖:
   ```bash
   npm install
   ```
2. 启动开发服务器:
   ```bash
   npm run dev
   ```
3. 访问 [http://localhost:3000](http://localhost:3000)

### 部署 (Docker)
确保你安装了 Docker Desktop。

在项目根目录下运行:
```bash
docker-compose up -d
```
应用将在 [http://localhost:3000](http://localhost:3000) 上线。

## 数据来源
本项目设计为读取上级目录 (`../`) 中的 `红楼梦`, `三国演义`, `水浒传`, `西游记` 文件夹。
Docker 部署时会自动将上级目录挂载到容器内的 `/data` 路径。
