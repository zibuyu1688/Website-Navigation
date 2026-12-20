# AI365 电商导航（AITool365）

电商AI导航是一个一站式导航平台，为电商从业者、跨境卖家和AI爱好者提供丰富的工具和资源索引。

## 功能特点

- **分类导航**：精心归类的电商平台、AI工具和建站资源，一目了然
- **多引擎搜索**：支持站内搜索、百度、Google、Bing和Gemini
- **AI工具全覆盖**：收录AI对话、写作、图像、视频、音频、设计、编程和提示词等各类工具
- **响应式设计**：完美适配桌面和移动设备
- **简洁界面**：用户友好的操作体验

## 主要分类

- **电商平台**：亚马逊、速卖通、Ebay、Lazada、Shopee等
- **社交平台**：全球及中国本地社交媒体
- **建站工具**：SEO工具、关键字工具、网站分析、域名注册等
- **AI对话**：通用AI助手、专业领域AI、多模态AI等
- **AI写作**：学术论文、商业文案、创意内容等写作工具
- **AI图像**：AI图片生成、人像处理、照片修复等
- **AI视频**：视频生成、编辑、数字人等
- **AI音频**：配音、音乐生成、语音转文字等
- **AI设计**：电商设计、UI/UX、3D模型等
- **AI编程**：代码生成、审查、全栈开发等
- **AI提示词**：综合提示词平台、专属工具等
- **Craft 开源创作软件**：20 款免费开源创作工具，按 AI 生成式媒体、图形与设计、视频与特效、音频、CAD、办公、开发者工具、社区应用 8 类整理，卡片直连官方下载包与使用文档

## 技术栈

- HTML5 
- CSS3
- JavaScript
- Bootstrap 5
- Bootstrap Icons

## 本地运行与发布

打开 `index.html` 预览中文首页，或打开 `en.html` 预览英文首页。生产环境使用 Vercel 的无扩展名地址，如 `/en`、`/product-sourcing` 和 `/en-product-sourcing`。普通静态服务器需要支持无扩展名地址才能完整测试站内跳转。

- 目录数据来自 `js/sites-data.js`、`js/sites-data-en.js` 和 `js/seller-tools.js`。图标映射在 `js/site-icons.js`。
- `js/directory.js` 为浏览器和构建脚本提供相同的分类、卡片及路径。新增独立专题时，在 `slugs` 中定义路径，并在 `tools/topics.mjs` 中添加双语内容。方括号内的工具名与 `hosts` 按顺序对应，构建会在该分类下查找相应域名。
- 页面模板在 `tools/page.mjs`，站点地址在 `seo.config.json`。根目录的首页和专题 HTML 均由脚本生成，不要直接编辑。
- 在 Node.js 18 或更新版本运行以下命令，无需安装依赖。第一行生成两种语言的静态页面、站点地图、robots.txt 和 llms.txt，第二行检查文件是否同步，第三行检查公式、语言互链、静态资源与站内链接。计算器的双语内容在 `tools/calculators.mjs`，计算公式在 `js/calculators.js`。

```sh
node tools/generate-sitemap.mjs
node tools/generate-sitemap.mjs --check
node tools/check-site.mjs
```

发布时一并提交生成文件。Vercel 直接发布已生成的静态文件，提交前务必执行以上三条命令。旧版分类哈希链接仍可用。删除专题时需要同时移除对应的旧 HTML，并为已有外链设置重定向。

上线后检查 `/sitemap.xml` 内的页面是否返回 200，确认不存在的路径返回 404。可在 Google Search Console 和 Bing Webmaster Tools 提交站点地图，按落地页和语言观察收录、展示与点击。记录 AI 引用时，保留查询词、平台、日期以及回答中实际引用的 URL。

## 贡献指南

欢迎提交Pull Request来完善导航资源：

1. Fork本项目
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个Pull Request

## 联系方式

如有任何问题或建议，请通过以下方式联系我们：

- 邮箱：[your-email@example.com](mailto:your-email@example.com)
- 微信：your-wechat-id

## 许可证

本项目采用 MIT 许可证 - 详情请参阅 LICENSE 文件 