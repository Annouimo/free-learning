# 启动会放映

打开 [index.html](index.html) 即可放映。独立离线文件由构建生成，包含图片、公式字体和脚本。网站版在 HTTP 服务下可按 S 打开 Reveal.js 演讲者窗口，单文件版不加载这个插件。

- 方向键推进或后退，空格前进。动画播放时按右方向键或空格可立即显示终态，R 重播当前动画。
- O 打开或关闭总览，F 请求全屏，B 暂时黑屏。触屏可滑动翻页。底部橙线显示全场进度，Home 返回封面。
- 旧入口 01.html 至 04.html 保留跳转。直接试讲可用 [平方和](index.html#/squares)、[知识图](index.html#/knowledge)、[第一幕](index.html#/act-1)、[第二幕](index.html#/act-2)、[第三幕](index.html#/act-3)、[第四幕](index.html#/act-4)。

## 更新

在 kickoff 目录使用 Node.js 22.12+ 或 24。运行 `npm ci` 后用 `npm run build` 更新静态入口、vendor 和 dist/kickoff.html。提交网站改动时一同更新静态入口。dist 仅用于单文件分发。

页面源码在 slides/，顺序由 build.mjs 中的 pages 列表确定。theme.css 管理样式，deck.js 处理公式，events.js 将 Reveal 的页面和 Fragment 事件连接到动画。线性代数四幕与回顾图共享 linear.html 的两个模板和 linear.js 的绘图逻辑。
