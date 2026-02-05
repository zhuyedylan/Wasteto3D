# ☕ From Waste to 3D: 家庭材料科技换新计划

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Gitee](https://img.shields.io/badge/Gitee-hogwarts--girls%2FWasteto3D-red)](https://gitee.com/hogwarts-girls/Wasteto3D)

> "让干湿垃圾在我们的实验室里实现循环利用。" —— Hogwarts Girls

## 📖 项目简介

**WasteTo3D** 是一个青少年 STEM 开源科研项目。我们致力于探索如何将家庭常见的废弃物——**咖啡渣（湿垃圾）**与**废弃吸管/塑料杯（PLA/PETG干垃圾）**——转化为高性能的 3D 打印线材。

本项目不仅包含了完整的化学改性配方和挤出工艺参数，还提供了一个基于 React + Google Gemini 的可视化 Web 平台，用于展示数据和辅助科研查询。

## ✨ 核心特性

- **♻️ 闭环回收**：跑通清洗、烘干、造粒、挤出、打印的全流程家庭微工厂方案。
- **🧪 核心配方**：公开了基于 ESO（环氧大豆油）和柠檬酸的增韧改性配方比例。
- **📊 数据可视化**：直观展示成本对比（降低 67%）与工艺流程图。
- **🤖 AI 科研助手**：集成了 Google Gemini 3 Flash 模型，可回答关于挤出温度、配方比例的技术问题。

## 🛠️ 技术栈

- **前端框架**: React 19, TypeScript
- **样式库**: Tailwind CSS
- **图表**: Recharts
- **AI 模型**: Google Gemini API (@google/genai)
- **图标**: Lucide React
- **构建工具**: Vite

## 🚀 快速开始

### 本地运行 Web 平台

1. 克隆仓库
   ```bash
   git clone https://gitee.com/hogwarts-girls/Wasteto3D.git
   cd Wasteto3D
   ```

2. 安装依赖
   ```bash
   npm install
   ```

3. 配置环境变量
   在根目录创建 `.env` 文件，并填入你的 Google Gemini API Key：
   ```env
   VITE_API_KEY=your_google_api_key_here
   ```
   *(注意：本地运行时需要将代码中的 `process.env.API_KEY` 替换为 `import.meta.env.VITE_API_KEY`，或者在 GitHub Secrets 中配置)*

4. 启动项目
   ```bash
   npm run dev
   ```

### 🌐 部署到 GitHub Pages

本项目已配置 GitHub Actions 自动部署。

1. 将代码推送到 GitHub 仓库。
2. 进入仓库页面，点击 **Settings (设置)**。
3. 在左侧菜单找到 **Pages (页面)**。
4. 在 **Build and deployment (构建与部署)** 下的 **Source (来源)** 选项中，选择 **GitHub Actions**。
5. 下次当你推送代码到 `main` 分支时，Actions 会自动构建并部署网页。

## 🔬 参与科研贡献

我们非常欢迎社区成员参与到这个环保计划中来！你可以：

1. **复现实验**：按照文档中的参数尝试制作线材，并反馈你的打印结果。
2. **改进配方**：如果你是化学爱好者，欢迎尝试添加纳米碳酸钙等填料并提交新的配方分支。
3. **完善代码**：帮助我们优化 Web 平台的 UI 或增加新的数据分析功能。

详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 📜 开源协议

本项目采用 [MIT License](./LICENSE) 开源协议。

## 👥 团队

**Hogwarts Girls** (SFLS Affiliated to SISU)
- 朱可人, 何亦悠, 王语宸, 郑纬颀

---
Made with ❤️ for a greener planet.