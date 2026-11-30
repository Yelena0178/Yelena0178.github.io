# Yelena — 个人学术主页 / Personal Academic Homepage

在线访问地址 / Live URL: **https://yelena0178.github.io/**

这是一个纯静态、零构建依赖的极简学术个人主页模板，支持**中英双语一键切换**与**浅色 / 深色主题切换**。

---

## 文件结构 / Repository Structure

- `content.js`：全站内容配置文件（个人简介、研究方向、论文/成果列表、开源项目、近期动态及双语界面文案）。**日常更新只需编辑此文件。**
- `index.html`：语义化页面结构、主题无闪烁初始化脚本与基础 SEO 元信息。
- `styles.css`：极简学术排版样式（支持浅色纸张风与深色石板风，兼容桌面端、移动端与打印视图）。
- `app.js`：纯原生 JavaScript 渲染与双语/主题切换逻辑。
- `.nojekyll`：告知 GitHub Pages 直接提供静态文件，跳过 Jekyll 处理。

---

## 如何修改个人主页内容 / How to Customize

### 方法一：直接在 GitHub 网页端修改（最快捷）
1. 打开仓库中的 [`content.js`](content.js)。
2. 点击右上角铅笔图标（**Edit this file**）。
3. 按注释修改 `profile`、`interests`、`works`、`projects`、`notes` 中的中英文字段（所有文本均采用 `{ zh: "...", en: "..." }` 格式）。
4. 点击 **Commit changes** 提交保存，GitHub Pages 通常会在 1 分钟内自动重新部署生效。

### 常见定制项
- **更换头像**：在 `content.js` 的 `profile.avatarUrl` 中填入图片地址（例如 `"https://github.com/Yelena0178.png"`），留空则显示极简首字母徽标。
- **添加外部链接**：在 `content.js` 的 `profile.links` 中取消注释或新增 Google Scholar、ORCID、arXiv、简历 PDF 等链接。
- **隐藏某个区块**：将 `works`、`projects` 或 `notes` 设为 `[]`，对应栏目与导航入口会自动隐藏。
- **切换默认语言**：将 `content.js` 顶部的 `defaultLang` 改为 `"zh"` 或 `"en"`。

---

## 本地预览 / Local Preview

无需安装 Node.js 或任何构建工具：
- 直接双击打开 `index.html` 即可预览；
- 或在仓库目录中运行本地静态服务器：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000`。
