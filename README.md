# 中药材拼图乐园 🌿

一个专为小学1-3年级（6-9岁）小朋友设计的中医药文化学习游戏。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20iPad-blue.svg)](https://github.com/wallwind/chinese-medicine-student)

## ✨ 功能特色

### 核心功能
- 🧩 **20种中药材拼图游戏** - 将中药材图片分割成拼图，拖拽拼接
- 📚 **中药材知识图鉴** - 展示已解锁的中药材信息
- 🏆 **成就徽章系统** - 根据完成情况解锁不同等级徽章
- 🎮 **三个难度等级** - 简单(4宫格)、中等(6宫格)、困难(9宫格)
- ⏱️ **游戏计时功能** - 记录每次拼图用时
- 💾 **进度自动保存** - 使用localStorage保存游戏进度

### 亮点功能
- 🎬 拼对后播放庆祝动画和科普介绍
- 🎵 拖拽、成功、错误等音效反馈
- 💡 提示功能可查看完整图片
- 📱 完美支持iPad触摸操作
- 🌐 PWA支持，可添加到主屏幕
- 📱 响应式设计，支持手机和平板

## 🎮 难度等级

| 难度 | 拼图数 | 网格 | 适合年龄 | 完成时间 |
|------|--------|------|----------|----------|
| 😊 简单 | 4块 | 2×2 | 6-7岁 | 1-3分钟 |
| 🤔 中等 | 6块 | 2×3 | 7-8岁 | 3-5分钟 |
| 😎 困难 | 9块 | 3×3 | 8-9岁 | 5-10分钟 |

## 🌿 中药材列表

包含20种常见中药材：

1. 枸杞 - 明目养肝
2. 菊花 - 清热降火
3. 金银花 - 清热解毒
4. 陈皮 - 健脾开胃
5. 甘草 - 调和百药
6. 红枣 - 补血养颜
7. 人参 - 大补元气
8. 当归 - 补血活血
9. 黄芪 - 补气固表
10. 山楂 - 消食化积
11. 薏米 - 健脾祛湿
12. 莲子 - 养心安神
13. 百合 - 润肺止咳
14. 桂圆 - 补血安神
15. 茯苓 - 健脾利水
16. 山药 - 补脾养胃
17. 薄荷 - 清凉解暑
18. 玫瑰花 - 疏肝解郁
19. 桑葚 - 滋阴补血
20. 罗汉果 - 清肺止咳

## 🚀 快速开始

### 在电脑上使用

1. **克隆项目**
   ```bash
   git clone git@github.com:wallwind/chinese-medicine-student.git
   cd chinese-medicine-student
   ```

2. **启动本地服务器**
   ```bash
   ./start_server.sh
   ```
   
   或者：
   ```bash
   python3 -m http.server 8000
   ```

3. **打开浏览器**
   
   访问 `http://localhost:8000`

### 在iPad上使用

1. **在Mac上启动服务器**
   ```bash
   ./start_for_ipad.sh
   ```

2. **在iPad的Safari中访问显示的地址**
   
   例如：`http://192.168.1.100:8000`

3. **添加到主屏幕（可选）**
   - 点击分享按钮 📤
   - 选择"添加到主屏幕"
   - 像App一样使用！

详细说明请查看 [iPad使用指南.md](iPad使用指南.md)

## 📱 设备支持

### 浏览器
- ✅ Chrome/Edge (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ 移动端浏览器

### 设备
- 💻 桌面电脑
- 📱 iPad (完美支持触摸)
- 📱 iPhone
- 📱 Android平板/手机

## 🛠️ 技术栈

- **前端框架：** 纯HTML/CSS/JavaScript
- **图片处理：** Canvas API
- **音效：** Web Audio API
- **数据存储：** LocalStorage
- **触摸支持：** Touch Events API
- **PWA：** Web App Manifest

## 📂 项目结构

```
chinese-medicine-student/
├── index.html              # 游戏主页面
├── style.css              # 样式文件
├── script.js              # 游戏逻辑
├── images/                # 中药材图片
│   ├── gouqi.jpg
│   ├── juhua.jpg
│   └── ...
├── start_server.sh        # 启动脚本
├── start_for_ipad.sh      # iPad启动脚本
├── test_images.html       # 图片测试页面
├── create_simple_images.html  # 图片生成工具
└── 文档/
    ├── 使用说明.md
    ├── iPad使用指南.md
    ├── 难度等级说明.md
    └── 更新日志.md
```

## 🎓 教育价值

通过游戏化的方式：
- ✅ 认识常见中药材
- ✅ 了解中药材的基本功效
- ✅ 培养观察力和认知能力
- ✅ 传播中医药文化知识
- ✅ 激发对传统文化的兴趣

## 📖 文档

- [使用说明](使用说明.md) - 详细使用指南
- [iPad使用指南](iPad使用指南.md) - iPad专用说明
- [难度等级说明](难度等级说明.md) - 三个难度详解
- [更新日志](更新日志.md) - 版本更新记录
- [快速开始](快速开始.txt) - 快速入门指南

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- 感谢所有为中医药文化传播做出贡献的人
- 感谢开源社区提供的技术支持

## 📧 联系方式

如有问题或建议，请提交Issue或联系项目维护者。

---

**让我们一起传播中医药文化，培养小朋友的学习兴趣！** 🌿✨
