# CXD101 

## 文件分工

- `index.html`：可独立打开的页面入口与资源引用。
- `content.js`：标题、介绍、CXD 方法、服务、理论和 CTA 等内容数据。日常文案维护优先改这里。
- `styles.css`：颜色、字体、布局和响应式断点。外观微调改这里。
- `app.js`：把内容数据渲染为页面区块。只有增加/修改页面结构时才需要改。
- `assets/`：页面图片等静态资源，当前包含 `logo.svg`。

## 修改文案

编辑 `content.js` 中的 `window.CXD_CONTENT`。数据采用 JavaScript 对象格式，支持多行字符串用 `\n` 表示。修改后刷新页面即可。为了避免注入 HTML，渲染器会把文案按纯文本输出；不要在数据值里写 HTML 标签。

## 修改外观

编辑 `styles.css`。品牌色与字体变量在文件顶部的 `:root` 中。响应式断点为 820px 和 520px。

## 文件位置与打开

入口同时提供在：

- `../cxd101-community-experience-designer.html`：适合现有文件路径与发布链接。
- `index.html`：与配套资源放在同一目录时使用。

请保持 `index.html`、`content.js`、`app.js`、`styles.css` 位于同一目录。Logo 已放在同目录的 `assets/logo.svg`，内容数据中以 `assets/logo.svg` 相对路径引用；该路径相对于 `app.js` 所在目录解析，因此 `index.html` 与上一级的单文件入口都能正确加载。若更换图片，覆盖同名文件即可，无需改代码。

页面使用原生 JavaScript，无构建步骤、无第三方运行时依赖。资源通过本地相对路径引用。直接用 `file://` 打开时，某些浏览器会限制 JavaScript 文件读取；若未渲染，可从工作区启动任意静态文件服务器，或使用保留的单文件入口自行手动修改。

## Logo 与图标

Logo 由参考图矢量化而来，主色 `#2260DB`（蓝）与 `#F7A303`（橙），左右严格对称。

- `assets/logo.svg`：横向标准标志，页面顶栏与首屏使用。
- `assets/favicon.svg`：方形图标，浏览器标签页优先使用。
- `assets/favicon-32.png`、`assets/favicon.ico`：旧浏览器回退。
- 原始交付版另存于 `../cxd101-logo/cxd101-logo.svg` 与 `../cxd101-logo/cxd101-avatar.svg`（方形头像用）。

站点配色以这两个主色为基准：`--green`（实为品牌蓝）承载主视觉与链接，`--lime` 与 `--orange` 用于强调和标签，`--forest` 为深蓝区块底色。改配色只需替换 `styles.css` 顶部变量。
