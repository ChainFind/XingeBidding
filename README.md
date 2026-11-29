# 信鸽投标 · 官方产品营销网站（V1.1）

信鸽投标（Xinge Bid）官网，纯静态单页营销站。品牌展示、产品营销、客户端下载、套餐销售与客户获客，无后端、无数据库、无在线支付。产品形态为**客户端本地安装**，官网不提供网页版登录与在线试用，授权由客服人工开通。

- 品牌口号：信鸽投标，使命必达。
- 技术栈：React 18 + TypeScript + Vite 5 + Tailwind CSS 3 + Lucide React
- 构建产物：`dist/`（可直接托管到 OSS / COS / Vercel / Netlify / Nginx）

> 当前状态：页面、交互、价格与转化流程已完成，可直接构建部署。
> **上线前需要补全客户端安装包下载地址、微信二维码与联系方式**，见「六、上线前必须完成的配置」。

---

## 一、页面结构

单页营销官网，模块顺序与《开发方案 V1.1》一一对应：

| 顺序 | 模块 | 组件文件 |
|---|---|---|
| 01 | 顶部导航 Header | `components/Header.tsx` |
| 02 | 首屏 Hero（左文右图，截图错位叠加） | `sections/HeroSection.tsx` |
| 03 | 产品能力概览 | `sections/ProductOverviewSection.tsx` |
| 04 | 用户痛点 | `sections/PainPointsSection.tsx` |
| 05 | AI 智能标书写作（四阶段流程） | `sections/AIWritingSection.tsx` |
| 06 | AI 智能标书审查（六大维度） | `sections/AIReviewSection.tsx` |
| 07 | 产品工作流程（五步） | `sections/WorkflowSection.tsx` |
| 08 | 真实产品界面（Tab 切换 + 大图预览） | `sections/ProductShowcaseSection.tsx` |
| 09 | 企业知识库与资料管理 | `sections/KnowledgeBaseSection.tsx` |
| 10 | 产品优势 | `sections/AdvantagesSection.tsx` |
| 11 | 应用场景 | `sections/ScenariosSection.tsx` |
| 12 | 价格套餐（月付/年付切换） | `sections/PricingSection.tsx` |
| 13 | 最终 CTA | `sections/CTASection.tsx` |
| 14 | Footer | `components/Footer.tsx` |
| - | 移动端底部悬浮栏 | `components/MobileBottomBar.tsx` |
| - | 微信咨询弹窗（全局单例） | `components/ContactModal.tsx` |

---

## 二、快速开始

```bash
# Node.js LTS（建议 18 / 20 / 22）
npm install
npm run dev        # 开发预览 http://localhost:5173
npm run build      # 类型检查 + 生产构建 + 预渲染，输出 dist/
npm run prerender  # 仅重跑预渲染（需先有 dist/）
npm run preview    # 预览 dist/
npm run typecheck  # 仅类型检查
```

国内网络如果 `npm install` 较慢：

```bash
npm install --registry=https://registry.npmmirror.com
```

---

## 三、目录结构

```text
src/
├── components/            # 复用组件
│   ├── Button.tsx         # 主/次/幽灵按钮（按钮与链接两种形态）
│   ├── Container.tsx      # 1280px 内容宽度容器
│   ├── ContactModal.tsx   # 微信咨询弹窗（二维码 / 复制微信 / 复制电话）
│   ├── Footer.tsx
│   ├── Header.tsx         # 吸顶导航 + 滚动高亮 + 移动端汉堡菜单
│   ├── MobileBottomBar.tsx
│   ├── Modal.tsx          # 弹窗基础组件（Esc 关闭 / 滚动锁定 / Portal）
│   ├── PricingCard.tsx
│   ├── PricingToggle.tsx  # 月付 / 年付切换
│   ├── Reveal.tsx         # 轻量入场动画
│   ├── ScreenshotViewer.tsx # 真实截图容器 + 大图预览
│   └── SectionHeading.tsx
├── config/                # 全部可配置内容（改这里，不改组件）
│   ├── assets.ts          # 产品截图路径与 alt
│   ├── contact.ts         # 微信二维码 / 微信号 / 电话 / 邮箱 / 客服文案
│   ├── navigation.ts      # 顶部导航 + 页脚导航
│   ├── pricing.ts         # 三档套餐、价格、权益
│   └── site.ts            # 品牌、安装包下载地址、备案号
├── context/
│   ├── AppContext.tsx     # 客户端下载 / 咨询弹窗统一入口
│   └── ToastContext.tsx   # 轻提示
├── hooks/                 # useInView / useTrackView / 滚动与锚点
├── lib/                   # analytics 埋点、copy 复制、cn 类名合并
├── sections/              # 13 个页面区块
├── styles/globals.css
├── App.tsx
├── entry-server.tsx       # 构建期预渲染入口（react-dom/server）
└── main.tsx               # hydrateRoot / createRoot 自适应

scripts/
└── prerender.mjs          # 构建后把页面渲染成静态 HTML 写回 dist/index.html

public/
├── images/logo.png             # 品牌 Logo（256×256，绿色圆形徽标）
├── images/ai-writing.png       # 真实产品截图（3192×1677）
├── images/ai-writing.webp      # 同图 WebP 压缩版（1600×841，约 50KB，页面优先使用）
├── images/bid-review.png       # 真实产品截图（3148×1677）
├── images/bid-review.webp      # 同图 WebP 压缩版（1600×852，约 67KB）
├── images/og-cover.png         # 社交分享封面 1200×630（微信 / X / 邮件）
├── images/contact-qrcode.svg   # ⚠️ 微信二维码占位，上线前替换
├── favicon.png                 # 浏览器标签图标（由 Logo 导出）
├── apple-touch-icon.png        # iOS 添加到主屏幕图标（180×180）
├── robots.txt
└── sitemap.xml
```

---

## 四、配置说明

所有营销文案的关键数据都集中在 `src/config/*`，改配置即可，不需要动组件。

### 1. 站点与跳转地址 — `src/config/site.ts`

| 字段 | 说明 |
|---|---|
| `brandName` / `englishName` / `slogan` | 品牌名、英文名、口号 |
| `downloadUrl` | 客户端安装包下载地址（exe 直链或网盘链接），「下载客户端」按钮跳转目标 |
| `downloadVersion` | 安装包展示版本号，用于下载相关文案 |
| `logo` / `favicon` | Logo 与站点图标路径 |
| `icp` | ICP 备案号，填写后显示在页脚 |

> `downloadUrl` 为空时，点击「下载客户端」不会跳转空白页，而是弹出提示「安装包下载地址正在配置，请联系微信客服获取安装包。」并提供「联系客服」快捷入口。
>
> 官网不设「登录系统」「免费体验」入口：产品为客户端安装模式，安装包下载后由客服人工开通授权。

### 2. 联系方式 — `src/config/contact.ts`

| 字段 | 说明 |
|---|---|
| `wechatQrCode` | 微信二维码图片路径 |
| `wechatId` | 微信号（为空时弹窗显示「待填写」，复制按钮给出提示） |
| `phone` | 联系电话 |
| `email` | 客服邮箱 |
| `customerServiceText` / `serviceTime` | 弹窗与服务时间文案 |
| `purchaseModalTitle` / `purchaseModalSubtitle` | 购买咨询弹窗文案 |

配置后，「复制微信号 / 复制电话」按钮会真实复制；未配置时会提示而不会静默失败。HTTPS 下走 Clipboard API，HTTP 环境自动降级为 `execCommand`。

### 3. 套餐价格 — `src/config/pricing.ts`

```ts
{
  id: "professional",
  name: "专业版",
  monthlyPrice: 299,
  yearlyPrice: 2990,
  ctaLabel: "立即购买",
  ctaAction: "purchase",  // purchase：购买咨询弹窗；sales：联企咨询弹窗
  recommended: true,
  badge: "推荐",
  features: ["包含个人版全部功能", "AI 智能标书审查", /* ... */],
  note: "可选的卡片补充说明",
}
```

- 月付/年付切换实时读取 `monthlyPrice` / `yearlyPrice`，无需改组件。
- 年付卡片自动显示「年付较按月支付节省 ¥xxx」，仅按价格计算，不做虚构折扣。
- 企业版 `ctaAction: "sales"`，弹窗切换为企业咨询文案。
- 权益文案请严格按系统真实能力填写，不要承诺尚未实现的多人协作/权限隔离能力。

### 4. 产品截图 — `src/config/assets.ts`

```ts
aiWriting: { src: "/images/ai-writing.png", webpSrc: "/images/ai-writing.webp", alt: "...", title: "...", width: 3192, height: 1677 }
bidReview: { src: "/images/bid-review.png", webpSrc: "/images/bid-review.webp", alt: "...", title: "...", width: 3148, height: 1677 }
```

`width` / `height` 必须与图片实际像素一致（用于提前占位、避免布局抖动）。

---

## 五、替换产品截图与二维码

产品截图已替换为 `ai-writing.png` / `bid-review.png` 真实界面；`contact-qrcode.svg` 仍是**明确标注内容的占位图**。

替换 / 更新截图的步骤：

1. 将真实截图导出为 png，放入：
   ```text
   public/images/ai-writing.png
   public/images/bid-review.png
   public/images/contact-qrcode.png   （建议 500×500，方形）
   ```
2. 修改 `src/config/assets.ts` 与 `src/config/contact.ts` 中对应的 `src` 路径，并把 `width` / `height` 改成新图实际像素。
3. `npm run build` 重新构建。

图片展示使用 `object-contain`，不会拉伸变形；点击任意截图可打开大图预览（支持 Esc 关闭）。

> 页面优先加载同名 `.webp`（约 100KB），PNG 仅作为老浏览器回退。替换截图时记得一并导出 WebP，命令见「八、SEO → 上线前必做」。

---

## 六、上线前必须完成的配置

- [x] 正式 Logo（`public/images/logo.png`，如需替换改 `site.ts` 中 `logo`）
- [ ] 主题色与 Logo 一致（`tailwind.config.js → brand / accent`）
- [ ] 客户端安装包下载地址 + 版本号（`site.ts → downloadUrl` / `downloadVersion`）
- [ ] 微信二维码 + 微信号 + 联系电话 + 客服邮箱（`contact.ts`）
- [x] 真实产品截图 2 张（`assets.ts`）
- [ ] 最终套餐价格、使用额度与权益（`pricing.ts`）
- [ ] ICP 备案号（`site.ts → icp`）
- [ ] 站点域名：`index.html` 的 canonical / og:url、`public/robots.txt`、`public/sitemap.xml`
- [ ] 价格与 JSON-LD `offers` 一致（`pricing.ts` ↔ `index.html`）
- [ ] `npm run build` 后确认 `dist/index.html` 内已包含正文（预渲染生效）
- [ ] 隐私政策、用户协议、产品服务条款页面（如需挂页脚，可在 `Footer.tsx` 增补链接）
- [ ] 浏览器 tab 标题与描述复核（`index.html`）

---

## 七、埋点（预留）

`src/lib/analytics.ts` 统一封装。事件会：

1. 写入 `window.dataLayer`（可直接对接 GTM / 百度统计 / 自建统计）；
2. 派发 `window` 自定义事件 `xinge:track`；
3. 开发环境打印到控制台。

| 事件 | 触发时机 |
|---|---|
| `hero_download_click` | Hero 区「下载客户端」 |
| `hero_feature_click` | Hero 区「了解产品」 |
| `header_download_click` / `header_contact_click` | 顶部导航转化按钮 |
| `writing_section_view` / `review_section_view` / `pricing_view` | 对应区块首次进入视口 |
| `writing_download_click` / `cta_download_click` / `mobile_download_click` | 各位置「下载客户端」 |
| `pricing_cycle_change` | 月付/年付切换 |
| `pricing_purchase_click` | 套餐按钮（含 plan / cycle / price） |
| `contact_qr_open` | 打开微信咨询弹窗（含 mode / plan） |
| `contact_wechat_copy` / `contact_phone_copy` | 复制微信号 / 电话成功 |
| `mobile_bar_click` | 移动端底部栏点击 |

接入统计工具时，只需在 `trackEvent()` 中补充上报调用。

---

## 八、SEO

### 1. 已内置的 SEO 能力

**抓取与索引**

- **构建期预渲染（最关键的改动）**：`npm run build` 在 `vite build` 之后会执行 `scripts/prerender.mjs`，用 `react-dom/server` 把整页渲染成静态 HTML 写回 `dist/index.html`。
  - 部署后的 HTML 源码直接包含 H1/H2/全部正文/图片 alt，百度等不执行 JS 的爬虫也能完整抓取；
  - 前端改为 `hydrateRoot` 接管，交互（弹窗/切换/动画）不变，但首屏不再白屏，LCP 更好；
  - 开发环境（`npm run dev`）仍为纯客户端渲染，无需额外配置。
- `robots.txt`：全站允许抓取 + 百度 `Host` 声明；
- `sitemap.xml`：含 `lastmod` 与 **图片 sitemap**（产品截图/分享封面）。

**页面基础信息**

- `lang="zh-CN"`、唯一 `canonical`；
- `title` / `description` / `keywords` / `author`；
- `robots: index, follow, max-image-preview:large, max-snippet:-1`；
- 百度移动适配声明 `applicable-device: pc,mobile`。

**结构化数据（JSON-LD，`@graph`）**

- `Organization`：品牌名 / Logo / 简介；
- `WebSite` + `WebPage`：站点层级关系、主图、语言；
- `SoftwareApplication`：应用分类、Windows 客户端、功能清单、截图、三档价格 `AggregateOffer`。
  - ⚠️ 修改 `src/config/pricing.ts` 的价格后，请同步更新 `index.html` 里 JSON-LD 的 `offers`，两处必须一致。

**社交分享**

- Open Graph + Twitter Card，封面为专用的 `public/images/og-cover.png`（1200×630，品牌渐变 + 产品界面）；
- 补齐 `og:image:alt` / `twitter:image` / `twitter:image:alt`，微信、X、Slack 等分享都有大图预览。

**内容与性能（Core Web Vitals）**

- 语义结构：单 `H1` → 区块 `H2` → 卡片 `H3`，`main` / `section` / `footer` 分区清晰；
- 图片：优先加载 WebP（1.3MB → 50KB），PNG 作为回退，全部带 `width`/`height` 与 `alt`，非首屏 `loading="lazy"`；
- 首屏主图 `preload` + `fetchpriority="high"` + `loading="eager"`，降低 LCP；
- 入场动画改为 `.js .reveal` 才隐藏，无 JS / 爬虫环境下正文默认可见（避免 `opacity:0` 影响索引与可访问性）。

### 2. 上线前必做

1. 域名：站点当前的正式域名是 `https://xinge.chainfind.org`，已写入 `index.html`（canonical / og:url / JSON-LD）、`public/robots.txt`、`public/sitemap.xml`、`src/config/site.ts → siteDomain`。**换域名时这 4 处必须一起改**，且全站只能有一个 canonical 域名（指向不存在的域名会导致搜索引擎丢弃 canonical、拒绝收录）；
2. 在百度搜索资源平台 / Google Search Console 提交 `sitemap.xml`，并按需做域名验证（可把验证 meta 加到 `index.html`）；
3. 服务端保证任意路径回退到 `index.html`（SPA 路由/锚点），404 返回真实 404 状态码；
4. 如果有备案号，填入 `site.ts → icp`，页脚会自动展示并链接到工信部；
5. 修改价格/套餐后同步 JSON-LD `offers`；
6. 替换截图后：同时更新 `src/config/assets.ts` 的尺寸，并重新导出同名 `.webp`（见下方命令）。

重新导出 WebP（macOS 自带 Python + Pillow）：

```bash
python3 -c "from PIL import Image; im=Image.open('public/images/ai-writing.png').convert('RGB'); w=1600; im.resize((w, round(im.height*w/im.width)), Image.LANCZOS).save('public/images/ai-writing.webp','WEBP',quality=86,method=6)"
```

---

## 九、部署

### 方式 A：国内云对象存储 + CDN（推荐国内用户）

1. `npm run build`
2. 将 `dist/` 内全部文件上传到 OSS / COS 根目录
3. 配置静态网站托管：默认首页 `index.html`
4. CDN 缓存建议：
   - `index.html`：不缓存或 60s（内容已预渲染，发版需及时生效）
   - `/assets/*`：`max-age=31536000`（文件名带 hash，可长期缓存）
   - `/images/*`：`max-age=604800`
5. 绑定已备案域名并开启 HTTPS

### 方式 B：Vercel / Netlify

- 构建命令：`npm run build`
- 输出目录：`dist`
- 无需环境变量

### 方式 C：Nginx

```nginx
server {
    listen 80;
    server_name www.example.com;
    root /var/www/xinge-bidding/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /assets/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location = /index.html {
        add_header Cache-Control "no-cache";
    }

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;
}
```

---

## 十、质量与测试结果

- `npm run typecheck`：通过（TypeScript strict，无 `any` 逃逸）
- `npm run build`：通过，产物 `dist/`（JS ~214KB / gzip ~67KB，CSS ~34KB / gzip ~6.5KB）
- 自动化交互验收（Chrome Headless，桌面 1440×900）全部通过：
  - 单 H1、标题/meta、锚点、图片 alt 与加载
  - 未配置下载地址时给出提示且不跳转
  - 月付 99/299/999、年付 990/2,990/9,990 正确切换
  - 立即购买 / 联系销售 分别打开购买弹窗与企业咨询弹窗
  - 未配置联系方式时复制给出提示；Esc 关闭弹窗
  - 截图大图预览、入场动画（滚动后 reveal）
  - 埋点写入 `dataLayer`
  - 桌面端无横向滚动、控制台无报错
- 响应式检查：1440 / 834 / 390 三档宽度截图见 `docs/screenshots/`

测试截图：

| 文件 | 说明 |
|---|---|
| `docs/screenshots/desktop-hero.png` | 桌面端首屏 |
| `docs/screenshots/desktop-full.png` | 桌面端整页 |
| `docs/screenshots/tablet-full.png` | 平板整页 |
| `docs/screenshots/mobile-hero.png` / `mobile-full.jpg` | 移动端首屏 / 整页 |
| `docs/screenshots/mobile-menu.png` | 移动端汉堡菜单 |
| `docs/screenshots/mobile-bottom.png` | 移动端底部悬浮栏 + 页脚 |
| `docs/screenshots/contact-modal.png` | 购买咨询弹窗 |

> 截图中的微信二维码仍为占位图，替换真实素材后即可达到上线状态。

---

## 十一、设计规范落地

- 主色 `#00916A`（取自 Logo 青绿），深色 `#00795D`（悬停 / 小号文字 / 图标底上的文字），浅色背景 `#E6F6F0`；金色点缀 `#C79A3C / #8A6420 / #FBF3DF`（取自 Logo 金色描边，用于「推荐」标签等）；正文 `#475569`，标题 `#111827`，边框 `#E5E7EB`（Tailwind 主题已内置 `brand / accent / ink / surface / line / success`）
- 对比度：`brand` `#00916A` 与白字 3.99:1（仅满足大号文字 AA），因此正文级小字统一用 `brand-dark`（5.39:1，满足 AA）；`brand-dark` 在 `brand-light` 上 4.83:1。若需按钮白字也严格达 AA，可把按钮底色改用 `brand-dark`
- 内容最大宽度 1280px，导航高度 72px（移动端 64px）
- 字体：Inter → PingFang SC → Microsoft YaHei
- 圆角：卡片 16px，按钮 12px
- 动效仅保留：导航吸顶、平滑滚动、卡片轻微悬停、按钮变色、图片轻微放大、图片预览弹窗；并遵循 `prefers-reduced-motion`
- 未使用 3D、粒子背景、大幅度视差动画

---

## 十二、已知范围与后续建议

**本版本（V1.1）明确不做：**

- 在线支付、自助注册、订单管理（购买流程为人工开通授权）
- 网页版在线体验与账号登录入口（产品为客户端安装模式）
- 后台管理、数据库、接口服务
- 多语言

**可选后续增强：**

- 接入统计平台（百度统计 / GA4 / 自建）
- 增加隐私政策、服务条款独立页面
- 套餐权益与客户端授权额度打通，展示「可用次数」等具体指标
- 安装包 CDN / 对象存储分发与版本更新日志
- 若后续支持团队协作，再在套餐中补充相关承诺
