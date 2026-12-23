# 内部会议演示

[开发预览](https://annouimo.github.io/free-learning/internal-meeting/) · [单文件离线版](https://annouimo.github.io/free-learning/internal-meeting/internal-meeting.html)

本演示用于内部方案讨论。当前仅有页面占位，不是定稿。涉及原启动会的示例直接切换到 [启动会](https://annouimo.github.io/free-learning/kickoff/)，不复制已有页面。

## 开发

在仓库根目录使用 Node.js 24：

```sh
npm ci --prefix kickoff
node internal-meeting/build.mjs
```

- `index.html` 为全部幻灯片的源文件，通过 section 的 ID 定位页面。
- `theme.css` 为独立的简洁样式。
- 共用 kickoff 已锁定的 Reveal.js 依赖，不另维护依赖版本。
- `dist/site/` 为静态预览，`dist/internal-meeting.html` 为单文件离线版本；不提交构建产物。
- 方向键、空格、触屏滑动翻页，O 总览，F 全屏，B 黑屏。
- dev 分支推送触发同一 Pages 工作流，同时保留启动会预览及其离线版。

本仓库公开，材料不包含未经授权的个人信息和私人讨论。
