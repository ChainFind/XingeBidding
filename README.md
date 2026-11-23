# 信鸽投标 · 官方产品营销网站（V1.1）

信鸽投标（Xinge Bid）官网，纯静态单页营销站。品牌展示、产品营销、套餐销售、客户获客，无后端、无数据库、无在线支付。

- 品牌口号：让 AI 帮你写标书，让每一次投标更高效。
- 技术栈：React 18 + TypeScript + Vite 5 + Tailwind CSS 3 + Lucide React
- 构建产物：`dist/`（可直接托管到 OSS / COS / Vercel / Netlify / Nginx）

> 当前状态：页面、交互、价格与转化流程已完成，可直接构建部署。
> **上线前需要补全真实截图、系统地址、微信二维码与联系方式**，见「六、上线前必须完成的配置」。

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
| 13 | FAQ | `sections/FAQSection.tsx` |
| 14 | 最终 CTA | `sections/CTASection.tsx` |
| 15 | Footer | `components/Footer.tsx` |
| - | 移动端底部悬浮栏 | `components/MobileBottomBar.tsx` |
| - | 微信咨询弹窗（全局单例） | `components/ContactModal.tsx` |

---

## 二、快速开始

```bash
# Node.js LTS（建议 18 / 20 / 22）
npm install
npm run dev        # 开发预览 http://localhost:5173
npm run build      # 类型检查 + 生产构建，输出 dist/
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
│   ├── FAQAccordion.tsx   # FAQ 手风琴（可访问性 aria 完整）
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
│   ├── faq.ts             # FAQ 问答
│   ├── navigation.ts      # 顶部导航 + 页脚导航
│   ├── pricing.ts         # 三档套餐、价格、权益
│   └── site.ts            # 品牌、系统地址、登录地址、备案号
├── context/
│   ├── AppContext.tsx     # 免费体验 / 登录 / 咨询弹窗统一入口
│   └── ToastContext.tsx   # 轻提示
├── hooks/                 # useInView / useTrackView / 滚动与锚点
├── lib/                   # analytics 埋点、copy 复制、cn 类名合并
├── sections/              # 14 个页面区块
├── styles/globals.css
├── App.tsx
└── main.tsx

public/
├── images/logo.svg
├── images/ai-writing.svg       # ⚠️ 产品截图占位，上线前替换
├── images/bid-review.svg       # ⚠️ 产品截图占位，上线前替换
├── images/contact-qrcode.svg   # ⚠️ 微信二维码占位，上线前替换
├── favicon.svg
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
| `systemUrl` | 现有产品系统地址，「免费体验」按钮跳转目标 |
| `loginUrl` | 登录地址，留空时回退到 `systemUrl` |
| `logo` / `favicon` | Logo 与站点图标路径 |
| `icp` | ICP 备案号，填写后显示在页脚 |

> `systemUrl` 为空时，点击「免费体验 / 登录系统」不会跳转空白页，而是弹出提示「产品体验入口正在配置，请联系微信客服。」并提供「联系客服」快捷入口（符合方案 6.3）。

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
aiWriting: { src: "/images/ai-writing.svg", alt: "...", title: "...", width: 1600, height: 1000 }
```

---

## 五、替换产品截图与二维码

当前仓库里的 `ai-writing.svg` / `bid-review.svg` / `contact-qrcode.svg` 是**明确标注内容的占位图**，不会伪造产品界面。

替换步骤：

1. 将真实截图导出为 **1600×1000 左右、比例一致** 的 png，放入：
   ```text
   public/images/ai-writing.png
   public/images/bid-review.png
   public/images/contact-qrcode.png   （建议 500×500，方形）
   ```
2. 修改 `src/config/assets.ts` 与 `src/config/contact.ts` 中对应的 `src` 路径（改后缀为 `.png`）。
3. `npm run build` 重新构建。

图片展示使用 `object-contain`，不会拉伸变形；点击任意截图可打开大图预览（支持 Esc 关闭）。

---

## 六、上线前必须完成的配置

- [ ] 正式 Logo（`public/images/logo.svg`，或改 `site.ts` 中 `logo`）
- [ ] 现有产品系统地址（`site.ts → systemUrl`）
- [ ] 登录地址（`site.ts → loginUrl`）
- [ ] 微信二维码 + 微信号 + 联系电话 + 客服邮箱（`contact.ts`）
- [ ] 真实产品截图 2 张（`assets.ts`）
- [ ] 最终套餐价格、使用额度与权益（`pricing.ts`）
- [ ] ICP 备案号（`site.ts → icp`）
- [ ] 站点域名：`index.html` 的 canonical / og:url、`public/robots.txt`、`public/sitemap.xml`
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
| `hero_trial_click` | Hero 区「免费体验」 |
| `hero_feature_click` | Hero 区「了解产品」 |
| `header_trial_click` / `header_login_click` | 顶部导航转化按钮 |
| `writing_section_view` / `review_section_view` / `pricing_view` | 对应区块首次进入视口 |
| `writing_trial_click` / `cta_trial_click` / `mobile_trial_click` | 各位置「免费体验」 |
| `pricing_cycle_change` | 月付/年付切换 |
| `pricing_purchase_click` | 套餐按钮（含 plan / cycle / price） |
| `contact_qr_open` | 打开微信咨询弹窗（含 mode / plan） |
| `contact_wechat_copy` / `contact_phone_copy` | 复制微信号 / 电话成功 |
| `mobile_bar_click` | 移动端底部栏点击 |

接入统计工具时，只需在 `trackEvent()` 中补充上报调用。

---

## 八、SEO

`index.html` 已内置：

- 标题：`信鸽投标 - AI智能标书写作与标书审查系统`
- 描述与关键词（按方案 8.2 / 8.3）
- Open Graph / Twitter Card
- `SoftwareApplication` JSON-LD 结构化数据
- `robots.txt`、`sitemap.xml`

> 部署到正式域名后，请把 `index.html` 中的 `https://www.xingebid.com`、`robots.txt`、`sitemap.xml` 替换为实际域名。

---

## 九、部署

### 方式 A：国内云对象存储 + CDN（推荐国内用户）

1. `npm run build`
2. 将 `dist/` 内全部文件上传到 OSS / COS 根目录
3. 配置静态网站托管：默认首页 `index.html`
4. CDN 缓存建议：
   - `index.html`：不缓存或 60s（便于发版即时生效）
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
  - 未配置系统地址时给出提示且不跳转
  - 月付 99/299/999、年付 990/2,990/9,990 正确切换
  - 立即购买 / 联系销售 分别打开购买弹窗与企业咨询弹窗
  - 未配置联系方式时复制给出提示；Esc 关闭弹窗
  - FAQ 展开、截图大图预览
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

> 截图中的产品界面与二维码为占位图，替换真实素材后即可达到上线状态。

---

## 十一、设计规范落地

- 主色 `#2563EB`，深蓝 `#1D4ED8`，浅蓝背景 `#EFF6FF`；正文 `#475569`，标题 `#111827`，边框 `#E5E7EB`（Tailwind 主题已内置 `brand / ink / surface / line / success`）
- 内容最大宽度 1280px，导航高度 72px（移动端 64px）
- 字体：Inter → PingFang SC → Microsoft YaHei
- 圆角：卡片 16px，按钮 12px
- 动效仅保留：导航吸顶、平滑滚动、卡片轻微悬停、按钮变色、图片轻微放大、FAQ 展开、图片预览弹窗；并遵循 `prefers-reduced-motion`
- 未使用 3D、粒子背景、大幅度视差动画

---

## 十二、已知范围与后续建议

**本版本（V1.1）明确不做：**

- 在线支付、自助注册、订单管理（购买流程为人工开通）
- 后台管理、数据库、接口服务
- 多语言

**可选后续增强：**

- 接入统计平台（百度统计 / GA4 / 自建）
- 增加隐私政策、服务条款独立页面
- 套餐权益与实际账号额度打通，展示「可用次数」等具体指标
- 若后续支持团队协作，再在套餐中补充相关承诺
