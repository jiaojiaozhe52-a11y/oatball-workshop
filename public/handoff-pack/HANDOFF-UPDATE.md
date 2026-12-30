# 燕麦球工坊 · 分享卡二期视觉交付与集成指南（交接 ChatGPT）

本次交付已由花店老虎确认全部定稿细节。本压缩包内已包含所有最终静态素材、源码与对照效果图，请按下列清单合入 `oatball-workshop` 正式仓库并执行验收与打包。

---

## 一、压缩包目录结构清单

- `01-正式代码/Card.tsx`：基于 `Card-最新版.tsx` 改造的新版组件
- `01-正式代码/shareCardRenderer.ts`：独立的 1080×1440 Canvas 分享卡绘制与模板配置模块
- `02-定稿底图-放到public-pantry/`：
  - `share_u1_stripe_pink.webp`（配色 1：粉白细纹 × 冰拿铁，甜口默认）
  - `share_u2_gingham_pink.webp`（配色 2：纯白粉格 × 冰抹茶拿铁）
  - `share_u3a_cocoa_strawberry.webp`（配色 3-A：浅焦糖奶咖竖纹 × 冰草莓牛乳，咸口默认）
  - `share_u4_stripe_sage.webp`（配色 4：鼠尾草奶绿竖纹 × 深绿细边白瓷盘 × 冰抹茶拿铁）
- `03-离线字体/`：
  - `ShareSerif.woff2`（Cormorant Garamond 600 Italic 子集，13.5 KB）
  - `SharePrint.woff2`（Noto Serif SC 600 SemiBold 子集，18.2 KB）
  - `ShareSans.woff2`（Noto Sans SC 400..600 子集，7.8 KB）
  - `ShareSalon.woff2`（Great Vibes 400 备用参考；正式仓库可直接复用现有 `Salon.woff2`）
  - `share-fonts.css`（`@font-face` 注册片段）
  - `FONTS-README.md` 与 `charset-manifest.txt`（全量字符表与 OFL-1.1 来源说明）
  - `original/`（原始未压缩字体 / `.ttf` 源文件与子集）
- `04-最终定稿效果图对照/`：
  - 4 张在无外网环境下由实际 Canvas + 上述离线 `.woff2` 导出的 **1213 抹茶酸奶蓝莓 `1080×1440` JPEG 成品图**，供集成后逐像素对照字距、行距、投影与色值验收。
- `HANDOFF-变更记录.md`：请直接追加到仓库根目录 `HANDOFF.md`。

---

## 二、文件操作清单（新增 / 替换 / 删除）

### 1. 替换文件
- `src/components/Card.tsx` ← 替换为 `01-正式代码/Card.tsx`

### 2. 新增文件
- `src/shareCard/shareCardRenderer.ts` ← 复制自 `01-正式代码/shareCardRenderer.ts`
- `public/pantry/share_u1_stripe_pink.webp`
- `public/pantry/share_u2_gingham_pink.webp`
- `public/pantry/share_u3a_cocoa_strawberry.webp`
- `public/pantry/share_u4_stripe_sage.webp`
- `public/pantry/ShareSerif.woff2`
- `public/pantry/SharePrint.woff2`
- `public/pantry/ShareSans.woff2`
- 在 CSS（`@font-face` 注册处）加入 `03-离线字体/share-fonts.css` 中的三段 `@font-face`
- 在字体授权说明文件（`fonts.txt`）追加 `Cormorant Garamond`、`Noto Serif SC`、`Noto Sans SC`（均 SIL OFL 1.1）

### 3. 建议删除的旧素材（删除前请再次全文检索最新分支引用）
- `public/pantry/tables.webp`
- `public/pantry/life.webp`
> 注：`build.mjs` 会校验 `public/pantry/` 下所有资源引用，未被引用的旧图需清理，否则小红书构建包校验会报错。

---

## 三、核心改动与保留约束核对

1. **视觉定稿参数已锁死**：
   - 统一纯俯视白瓷花边盘 + 微倾斜杯身 + 左下 `2-A` 硫酸纸三层色卡 + 右上 `Atelier d’Avoine / 燕麦球工坊 / 今日手作手记 / N° 配方码`。
   - 卡片左下三层标签定稿为：**`外皮` / `中层` / `夹心`**（适配全部 128 种甜咸搭配）。
   - 严禁在导出图上恢复「甜点」「午后」、克重、热量、步骤、二维码或话题列表。
2. **交互逻辑保留**：
   - 甜口默认选中配色 1（`stripe_pink`），咸口默认选中配色 3-A（`cocoa_strawberry`）。
   - 用户可点击 4 套餐盘按钮自由切换，也可点击「随机换一盘」（保证切换到其余 3 套之一）。
   - **已取消分享卡 3 套字体切换按钮**（清理了 `faces / face / setFace` 状态），不改动主界面做球页字体功能。
   - **完全保留** `cut(selection, mode)`、四位配方码、`7` 个笔记默认全选话题（含 `#干螂球`）、小红书保存/评论带图/发笔记、`花店老虎` 鼓励卡、配方接力、冰箱与 `campaign.ts` 默认关闭状态。
3. **注意事项**：
   - 若正式仓库 `Cut.tsx` 所在路径或导出方法有微调，请核对 `shareCardRenderer.ts` 顶部 `import { cut, loadImage } from '../components/Cut'`。
   - 请确保 `vite` / `build.mjs` 中的资源内联逻辑能把 `SHARE_BACKGROUNDS` 静态数组中的 4 张 `.webp` 与 3 个 `.woff2` 正常打包进单文件 HTML 和小红书 ZIP。
   - 合并后请运行 `npm run lint`、`npm test`、`npm run build`，并使用 `1213 / 1212 / 1443 / 1121 / 1422 / 4111 / 6344` 对照 `04-最终定稿效果图对照/` 完成视觉与 384 配方码回归验收。

---

## 四、可追加到根目录 `HANDOFF.md` 的变更记录

```markdown
## 变更记录 · 分享卡二期视觉定稿（4 套新模板 + 离线字体子集）

- **模板与底图**：取消旧版六套拼图底图（`tables.webp`、`life.webp`），替换为 4 套 `1080×1440` 纯俯视法式餐桌 WebP 底图（`share_u1_stripe_pink.webp`、`share_u2_gingham_pink.webp`、`share_u3a_cocoa_strawberry.webp`、`share_u4_stripe_sage.webp`）。
- **交互与默认值**：甜口默认配色 1（晨光粉纹），咸口默认配色 3-A（烤饼干奶咖）；新增「随机换一盘」按钮；取消分享卡旧版字体切换（主界面字体选择不受影响）。
- **视觉渲染抽离**：新增 `src/shareCard/shareCardRenderer.ts`，保留 `cut(selection, mode)` 真实切面并与当前三层食材名称（标签统一为「外皮 / 中层 / 夹心」）、色卡、四位配方码同步；采用四重接触阴影与瓷盘反光融合算法消除贴纸感。
- **离线字体**：保留 `Salon.woff2`，新增精简离线子集 `ShareSerif.woff2`（Cormorant Garamond 600 Italic）、`SharePrint.woff2`（Noto Serif SC 600，全量覆盖 24 食材及新增汉字）与 `ShareSans.woff2`（Noto Sans SC 400..600），均为 SIL OFL 1.1 授权，不依赖 Google Fonts 在线请求。
```
