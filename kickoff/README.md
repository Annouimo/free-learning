# 启动会放映

[正式版](https://www.annouimo.com/research/free-learning/) · [研究栏目下载入口](https://www.annouimo.com/research/) · [开发预览](https://annouimo.github.io/free-learning/kickoff/)

正式版的单文件 HTML 可通过研究栏目「自由学习启动会」右侧的下载图标获取。开发预览亦提供[单文件 HTML](https://annouimo.github.io/free-learning/kickoff/kickoff.html)。在线版是多文件网页，直接保存其入口 HTML 不等于下载离线版。

方向键、空格、触屏滑动翻页。R 重播，O 总览，F 全屏，B 黑屏，Home 返回封面。动画播放时按右键或空格直接显示终态。

## 构建

在 kickoff 目录使用 Node.js 24，执行：

```sh
npm ci
npm run build
```

- `src/` 保存页面、动画、公共样式和素材。
- `dist/site/` 是可直接部署的静态网站。通过 HTTP 服务访问时可使用演讲者窗口（S）。
- `dist/kickoff.html` 是可独立打开的离线版。
- 构建生成的文件及第三方库不提交。dev 推送后 GitHub Actions 自动更新 Pages。
- 稳定版本的两个产物经确认后复制到个人网站仓库的 `src/public/assets/research/free-learning/`，同时记录来源提交（`source-version.txt`）；无需个人网站执行本仓库构建。
- `启动会原稿.md` 及 `drafts/` 为历史讨论材料，不是现行讲稿。最终演示内容以 `src/slides/` 为准；不另维护一套重复讲稿。

## 学科带头人版

同一次构建生成五页主线的 dist/site/leaders.html 和独立离线文件 dist/leaders.html。旧版入口保持不变。正文按钮直接进入案例，E 打开目录，Esc 或左上角按钮返回。浏览器全屏时可用按钮避免退出全屏。

src/algebra.html 来自 [线性代数知识体系](https://github.com/Annouimo-Atlas/research/blob/main/线性代数/知识体系.html)，Git blob 为 50fd510af2196ea1201c1e0f802f258ebed1eb53。更新时核对场景 7 及初始化调用，构建时才插入跳转逻辑。
