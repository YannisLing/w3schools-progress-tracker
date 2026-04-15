# W3Schools Progress Tracker

一个浏览器扩展，用于在W3Schools网站上追踪你的学习进度，帮助你记录哪些章节已经阅读过。

## 功能特点

- 📌 在每个教程的左侧目录栏添加标记框
- ✅ 点击标记框可以标记章节为已阅读
- 💾 使用localStorage存储数据，确保刷新页面后数据不丢失
- 🎨 与W3Schools网站风格一致的美观设计
- 🛠️ 修复了点击标记框时不会触发目录展开/折叠的问题

## 安装方法

### 从GitHub克隆

1. **克隆仓库**
   ```bash
   git clone https://github.com/your-username/w3schools-progress-tracker.git
   ```

2. **打开浏览器扩展管理页面**
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Firefox: `about:addons`

3. **启用开发者模式**
   - 在扩展管理页面右上角找到并启用"开发者模式"

4. **加载扩展**
   - 点击"加载已解压的扩展程序"
   - 选择克隆的仓库目录

## 使用方法

1. **访问W3Schools教程**
   - 打开任何W3Schools教程页面，如HTML、CSS、JavaScript等

2. **标记阅读状态**
   - 在左侧目录栏中，每个章节标题后都会显示一个复选框
   - 阅读完一个章节后，点击对应的复选框标记为已完成

3. **查看进度**
   - 标记状态会自动保存，刷新页面后仍然保持
   - 已标记的章节会显示为已完成状态

## 技术实现

- **Manifest V3**：使用最新的浏览器扩展标准
- **内容脚本**：注入到W3Schools页面，添加标记框功能
- **localStorage**：本地存储阅读状态，确保数据持久化
- **事件处理**：阻止事件冒泡，确保点击标记框时不会触发目录展开/折叠

## 支持的教程页面

- HTML教程
- CSS教程
- JavaScript教程
- Python教程
- SQL教程
- PHP教程
- Java教程
- C++教程
- 以及其他W3Schools上的教程页面

## 项目结构

```
w3schools-progress-tracker/
├── manifest.json        # 扩展配置文件
├── content.js           # 核心功能脚本
├── styles.css           # 样式文件
└── README.md            # 项目说明
```

## 贡献指南

欢迎贡献代码或提出改进建议！

1. **Fork本仓库**
2. **创建功能分支**
   ```bash
   git checkout -b feature/your-feature
   ```
3. **提交更改**
   ```bash
   git commit -m "Add your feature"
   ```
4. **推送到分支**
   ```bash
   git push origin feature/your-feature
   ```
5. **创建Pull Request**

## 许可证

本项目采用MIT许可证 - 详情请见LICENSE文件

## 联系方式

- 项目链接：[https://github.com/your-username/w3schools-progress-tracker](https://github.com/your-username/w3schools-progress-tracker)
- 问题反馈：[GitHub Issues](https://github.com/your-username/w3schools-progress-tracker/issues)

## 注意事项

- 此扩展仅在W3Schools网站上生效
- 数据存储在浏览器的localStorage中，清除浏览器数据会导致进度丢失
- 扩展会自动检测页面结构变化，确保在动态加载的内容上也能正常工作
