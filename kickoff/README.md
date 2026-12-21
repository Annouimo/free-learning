# 启动会放映

[开发预览](https://annouimo.github.io/free-learning/kickoff/) · [离线版](https://annouimo.github.io/free-learning/kickoff/kickoff.html)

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
- 稳定版本的静态网站产物经确认后复制到个人网站研究栏目；无需个人网站执行本仓库构建。
- `drafts/` 存放曾用于讨论的设计稿。原稿、讲稿保留参考，讲稿可能与当前画面有差异。
