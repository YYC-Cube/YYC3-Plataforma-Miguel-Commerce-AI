# Miguel Commerce AI — YYC3-Plataforma-Miguel-Commerce-AI

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Plataforma-Miguel-CommerceAI/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Plataforma-Miguel-CommerceAI/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Recharts](https://img.shields.io/badge/Recharts-2-22b5bf?logo=recharts&logoColor=white)](https://recharts.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-56%25-yellow)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

Miguel Commerce AI 是一套葡萄牙语（pt-BR）本地优先商业运营工作台：13 个功能页（仪表盘、商品目录、机会雷达、比价器、本地 AI 内容工作台、联盟链接、内容工作室、营销计划、自动化核查、Analytics、报表导出与设置）。数据存浏览器 localStorage，无账号、无后端、未连接任何电商/AI/支付服务；Recharts 可切换指标趋势图，支持 CSV/JSON 导出与 Next.js 项目 ZIP 下载。React 19 + Vite 8 + Tailwind CSS 4 + Recharts。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **13 页工作台**（`src/App.tsx` groups）：Workspace（Dashboard/Produtos/Radar/Comparador）、Crescimento（IA/Afiliados/Estúdio/Campanhas/Automação）、Gestão（Analytics/Relatórios/Configurações），侧栏分组导航。
- **商品目录与比价**（`src/components/Catalog.tsx`）：商品 CRUD（名称/价格/分类/平台/URL/图片/描述/热度/潜力/精选标记）、手动比价记录与详情弹窗。
- **本地「AI」内容生成**（`src/lib/commerce.ts` ContentProvider）：8 类文案模板（标题/描述/广告/Instagram 文案/视频创意/内容策略/传播策略/产品分析）确定性生成，可扩展接口留待服务端接入。
- **Recharts 指标图**（`src/components/Dashboard.tsx`）：metrics 指标卡 + 可切换指标的趋势折线图。
- **本地持久化与导出**：localStorage（`miguel-commerce-ai:v1`）、CSV 商业报表（UTF-8 BOM）、工作区 JSON 备份、Next.js 项目 ZIP 下载（`public/miguel-commerce-ai.zip`）。
- **pt-BR 本地化**：货币 `Intl.NumberFormat('pt-BR', BRL)`、日期格式与全葡语 UI。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx 工作台导航"]
    B --> C["components/Dashboard 指标与图表"]
    B --> D["components/Catalog 目录与比价"]
    B --> E["components/Tools IA/内容/计划/报表"]
    F["lib/commerce.ts 类型+模板+存储"] --> B
    G["localStorage miguel-commerce-ai:v1"] --> F
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`） |
| `src/main.tsx` | React 19 入口 |
| `src/App.tsx` | 侧栏分组导航、全局搜索/通知/帮助弹层、数据装载与持久化 |
| `src/lib/commerce.ts` | 类型定义、localStorage 存取、pt-BR 格式化、URL 校验、本地 ContentProvider 模板 |
| `src/components/Dashboard.tsx` | 指标卡与 Recharts 折线图 |
| `src/components/Catalog.tsx` | 商品 CRUD、比价记录、详情/表单/删除弹窗 |
| `src/components/Tools.tsx` | IA 生成、联盟链接、内容草稿、营销计划、自动化核查、报表导出 |
| `next-export/` | 可下载的 Next.js 独立项目源（`scripts/package-next.py` 打包为 ZIP） |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 无账号、无凭证、无后端：工作区数据仅存本浏览器 localStorage，不同设备/端口不互通。
- 未连接任何 marketplace、AI 服务或支付服务；「AI」内容由本地确定性模板生成。
- 未来接入远程 AI 须经服务端适配器（`ContentProvider` 扩展点），凭证绝不打包进前端。
- 商品/报价 URL 经 http/https 协议白名单校验；导出文件在客户端生成。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-plataforma-miguel-commerce-ai/README.md) · [架构说明](./docs/yyc3-plataforma-miguel-commerce-ai/yyc3-plataforma-miguel-commerce-ai-架构说明.md) · [快速开始与构建测试](./docs/yyc3-plataforma-miguel-commerce-ai/yyc3-plataforma-miguel-commerce-ai-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-plataforma-miguel-commerce-ai/yyc3-plataforma-miguel-commerce-ai-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [next-export/README.md](next-export/README.md) | Next.js 独立版使用说明（葡语） |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

Miguel Commerce AI is a Portuguese (pt-BR) local-first commerce operations workspace: 13 feature pages (dashboard, product catalog, opportunity radar, price comparator, local-AI content workbench, affiliate links, content studio, campaign planning, automation checks, analytics, report exports and settings). Data lives in browser localStorage — no accounts, no backend, and no marketplace/AI/payment service is connected; a Recharts trend chart with switchable metrics, CSV/JSON exports, and a downloadable Next.js project ZIP. React 19 + Vite 8 + Tailwind CSS 4 + Recharts. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **13-page workspace** (`src/App.tsx` groups): Workspace (Dashboard/Products/Radar/Comparator), Growth (AI/Affiliates/Studio/Campaigns/Automation), Management (Analytics/Reports/Settings), with grouped sidebar navigation.
- **Catalog & price comparison** (`src/components/Catalog.tsx`): product CRUD (name/price/category/platform/URL/image/description/popularity/potential/featured), manual offer records and detail modals.
- **Local "AI" generation** (`src/lib/commerce.ts` ContentProvider): deterministic templates for 8 content types (titles/descriptions/ads/Instagram captions/video ideas/content ideas/promotion strategy/product analysis), with an extension interface for future server-side providers.
- **Recharts metrics** (`src/components/Dashboard.tsx`): metric cards plus a trend line chart with a switchable metric selector.
- **Local persistence & exports**: localStorage (`miguel-commerce-ai:v1`), a UTF-8 BOM CSV business report, a JSON workspace backup, and a Next.js project ZIP download (`public/miguel-commerce-ai.zip`).
- **pt-BR localization**: `Intl.NumberFormat('pt-BR', BRL)` currency, local date formats and a fully Portuguese UI.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx workspace navigation"]
    B --> C["components/Dashboard metrics & charts"]
    B --> D["components/Catalog catalog & comparator"]
    B --> E["components/Tools AI/content/plans/reports"]
    F["lib/commerce.ts types+templates+storage"] --> B
    G["localStorage miguel-commerce-ai:v1"] --> F
```

### Security / Privacy

- No accounts, no credentials, no backend: workspace data stays in this browser's localStorage and never syncs across devices or ports.
- No marketplace, AI provider or payment service is connected; "AI" content comes from local deterministic templates.
- Future remote AI providers must go through a server-side adapter (the `ContentProvider` extension point) — credentials never belong in the frontend bundle.
- Product/offer URLs are validated against an http/https allowlist; exports are generated client-side.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
