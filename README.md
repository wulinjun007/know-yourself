# 知己 · KNOW YOURSELF

性与生殖健康科普站，中英双语，静态页面，零第三方请求。每一篇都写明适合谁读、谁写的、谁审的、什么时候核对过，出处可以逐条查。

> **上线前必读**：内容还没有经过医学专家审核，页面上都标着“待专家审核”。主办单位、备案号也还空着。这是实情，不是占位客套。

线上地址：<https://wulinjun007.github.io/know-yourself/>

## 先看什么

如果你是来找内容的：首页「我遇到的情况」按时间窗组织（事后避孕 120 小时内、HIV 暴露后预防 72 小时内等），比专题页更急用。

如果你是来看怎么做的：`src/ui/` 是版式，`src/content/` 是内容，`src/assets/css/site.css` 顶部的 `:root` 是全部设计令牌。

## 快速开始

```bash
node build.mjs                                 # 生成 dist/（零依赖，Node 18 及以上）
node check-links.mjs                           # 自检站内链接、锚点、图片、视频
node copy-lint.mjs src/content                 # 文案自查：套话、“不是…而是…”句式、长句
python3 -m http.server 8080 --directory dist   # 本地预览 → http://localhost:8080/

node build.mjs docs && node check-links.mjs docs   # 重新生成要发布的 docs/ 目录
```

没有 `npm install`，没有依赖。改完内容重新执行 `node build.mjs`。

构建自己会拦三类错误，任何一类出现都直接失败、不产出：中英文的文案键不一致；某个文案键取到了空值（多半是键名写错）；生成出来的页面里有未定义的值、没有文字的链接、没展开的 `{{占位符}}`、缺 `alt` 的图片。

## 结构

```
know-yourself/
├─ build.mjs                 静态生成器（含中英文字段对齐自检、输出自检）
├─ check-links.mjs           站内链接自检
├─ copy-lint.mjs             文案自查
├─ deploy/pages.yml         备用的自动部署工作流（启用方法见下）
└─ src/
   ├─ site.mjs               品牌、域名、署名、备案、纠错入口
   ├─ content/
   │  ├─ zh.mjs / en.mjs     基础文案（求助热线、关于、隐私政策）
   │  ├─ home.mjs            新版首页文案，以及覆盖项
   │  ├─ scenarios.mjs       「我遇到的情况」
   │  ├─ data.mjs            图表数据与出处（和专题正文共用同一组数字）
   │  ├─ resources.mjs       开源项目、机构页面、参照的规范
   │  ├─ changelog.mjs       更新记录
   │  ├─ credits.mjs         照片署名台账（由脚本从 Wikimedia Commons 生成）
   │  └─ topics/*.mjs        9 个专题，每个文件含 zh / en 两份
   ├─ ui/                    页面模板、图表、照片与视频组件、自绘图标
   └─ assets/                样式、脚本、照片（WebP + JPEG）、动画（MP4 + 静帧）
```

## 页面

| 中文 | 英文 |
| --- | --- |
| `/` | `/en/` |
| `/scenarios/` 我遇到的情况 | `/en/scenarios/` |
| `/topics/<slug>/`（9 个专题） | `/en/topics/<slug>/` |
| `/resources/` 资源 | `/en/resources/` |
| `/changelog/` 更新记录 | `/en/changelog/` |
| `/about/`、`/privacy/` | `/en/about/`、`/en/privacy/` |
| `/404.html`（中英同页） | 同左 |

专题：青春期与身体、月经健康、知情同意与边界、避孕基础、性传播感染、HPV 与疫苗、何时就医、常见迷思、给家长的建议。

## 为“国内 + 海外”做了什么

1. **零第三方请求。** 不引用外部字体、图床、统计或广告脚本。字体用系统字体，图标内联，图片、动画随站点自托管。
2. **内容安全策略（CSP）。** 每个页面只允许同源的脚本、样式、图片和视频，从机制上杜绝第三方请求。页面没有内联样式。
3. **全部相对路径。** 部署在根域名、子目录或内网都可以，链接不用改。
4. **外链不带来源页地址。** `rel="noopener noreferrer"` 加 `<meta name="referrer" content="no-referrer">`，点去机构或热线网站时，对方不知道读者刚在看哪一页。
5. **分享卡不含敏感字。** 链接被转发时的预览图和标题是“问清楚，再决定”，不替读者“出柜”。
6. **快速离开不留本页历史。** 用 `location.replace`，浏览器历史里不会留下当前页。
7. **合规信息位。** 每个专题标注适合人群、编写者、审核者、核对日期和出处；页脚预留主办单位与备案号；未填写的显示琥珀色“待填写”，不伪造。
8. **中英双语各有独立网址。** 自动生成 `hreflang`、canonical 和 `sitemap.xml`。
9. **无障碍。** 键盘可操作，跳转链接，文字对比度按 AA 设计；自动播放的动画可以暂停；系统开启“减少动态效果”时不自动播放。图表带文字说明。

## 动效

只有四种：页头分隔线、菜单展开、图文显现、阅读进度。没有滚动视差，没有逐字出现，没有装饰性循环。

时长与曲线写在 `site.css` 的 `:root` 里，每一个都对应公开源码里的一个值：

| 令牌 | 值 | 用在哪 | 出处 |
| --- | --- | --- | --- |
| `--dur-fast` | 100ms | 悬停、按钮、链接的颜色与底色 | Ant Design `motionDurationFast`（`components/theme/themes/seed.ts`：`motionUnit: 0.1, motionBase: 0`） |
| `--dur-base` | 200ms | 页头分隔线、菜单图标的旋转 | Ant Design `motionDurationMid`（同上） |
| `--dur-reveal` | 400ms | 动画和图片进入视口时的一次性显现 | IBM Carbon `duration.slow-01`（`packages/motion/tokens/motion.tokens.json`） |
| `--ease-out` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | 默认曲线 | Ant Design `motionEaseOut` |
| `--ease-in-out` | `cubic-bezier(0.645, 0.045, 0.355, 1)` | 进出都有的过渡 | Ant Design `motionEaseInOut` |

原则层面的三条来自 Apple HIG 的 Motion 页（那一页只讲原则，不给毫秒数）：动效要有目的、不能盖过内容；力求简短准确；动效必须是可选的。所以自动播放的动画可以暂停，系统要求减少动态时不自动播放，而且没有任何信息只靠动效传达。

GitHub 的 Primer 在 `primer/primitives` 仓库里没有公开的动效时长令牌，时长没有照它。

## 部署

现在用的是“从分支发布”：GitHub Pages 直接读取仓库里的 `docs/` 目录。改完内容后执行 `node build.mjs docs && node check-links.mjs docs`，把 `docs/` 一起提交、推送，一两分钟后生效。

之所以没用自动部署：本机 `gh` 的登录令牌没有 `workflow` 权限，推不了工作流文件。想换成“推送后自动构建”，做两步：

```bash
gh auth refresh -s workflow            # 在浏览器里完成一次授权
mkdir -p .github/workflows && git mv deploy/pages.yml .github/workflows/pages.yml
gh api -X POST repos/<owner>/<repo>/pages -f build_type=workflow   # 若已用分支发布过，改用 -X PUT 换成 workflow
```

换好之后就可以把 `docs/` 从仓库里删掉，并在 `.gitignore` 里忽略它。

域名在 `src/site.mjs` 的 `origin` 里，改了域名要同步改这里，否则 canonical 和站点地图会指向旧地址。

**中国大陆**：服务器在中国境内需要先完成 ICP 备案。个人主体一般不能备案医疗健康类内容，需要企业或机构主体。备案通过后，在 `src/site.mjs` 填入 `org`、`icp`、`origin`，重新部署到国内云厂商，上线后完成公安联网备案并填入 `police`。境外站点在大陆访问不稳定，也不属于合规运营。

## 上线前必须补齐

都在 `src/site.mjs`：

- [ ] `reviewer`：审核专家的姓名与资质。境内健康科普要求内容经相应领域专家审核，这是最重要的一项。
- [ ] `author`：编写者署名。
- [ ] `org`、`icp`、`police`：主办单位与备案信息（境内托管时）。
- [ ] 大陆法律法规条文在国家法律法规数据库里逐条比对。
- [ ] 请熟悉互联网与医疗广告的律师过一遍内容。

## 图片与动画

- 照片来自 Wikimedia Commons，只选许可证明确、允许改编的（CC0、公有领域、CC BY、CC BY-SA）。每一张都逐张看过：没有可识别的未成年人，没有裸体或暗示性画面，没有品牌标识，没有带血画面。作者和许可证标在每张图下面，完整台账在 `src/content/credits.mjs`。
- 改动过（裁切、缩放、转格式）的图以原许可证共享。
- 动画是自己用 Pillow 逐帧渲染、ffmpeg 编码的，数字和专题正文共用 `src/content/data.mjs`。

## 内容许可

本站文字与图表的许可尚未确定，确定之前保留所有权利。照片与插画归各自作者，见署名。
