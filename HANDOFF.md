# 燕麦球工坊 · 项目交接文档（供 ChatGPT 评审 & Codex 落地）

> 更新时间：2026-12-29  
> 当前状态：前端可运行、编译与 TypeScript 校验全部通过（`vite build` / `tsc --noEmit` 零报错），纯前端静态应用（无后端、无运行时 AI 生图、数据仅存 `localStorage`）。

---

## 1. 项目定位与发布规划

- **项目名称**：燕麦球工坊（严禁使用原网红博主昵称「干螂球 / 干狼球」及相关词，避免侵权）
- **核心场景**：免烤隔夜三层燕麦球（保鲜膜摊平 → 抹中层酱 → 放主夹心 → 包紧搓圆 → 冷藏 → 切开）搭配与仪式感体验小工具。
- **目标分发平台（按先后顺序）**：
  1. **小红书小工具**（当前第一优先级）
  2. 抖音小工具生态
  3. 微信小程序
  4. 个人网页部署

---

## 2. 技术栈与运行命令

- **框架**：React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + `lucide-react`
- **本地开发**：`npm run dev`（端口 3000）
- **类型校验**：`npm run lint`（`tsc --noEmit`）
- **生产构建**：`npm run build`（输出到 `dist/`）
- **关键构建配置（`vite.config.ts`）**：
  - 内置 `copy-unbundled-src-assets` 插件，构建时会把 `src/assets` 复制到 `dist/src/assets`，保证代码里 `/src/assets/images/...` 路径在生产构建中正常加载。
  - 若未来迁移到小程序或 CDN，建议统一改为 ES `import` 或转存到对象存储/压缩为 WebP。

---

## 3. 已锁定的视觉与产品约束（迭代时请勿回退）

1. **视觉色板（零黄调）**：
   - 甜口模式：冷调粉白 + 瓷白毛玻璃 + 浅薄荷点缀；背景为粉白竖条纹 `/assets/aistudio/____6__b879497f.jpg`。
   - 咸口模式：薄荷白 + 瓷白毛玻璃 + 浅粉点缀；背景为薄荷竖条纹 `/assets/aistudio/____7__ec335b54.jpg`。
   - **禁止**在 UI 中出现黄色、金色、米色、琥珀色、棕色底框，禁止重新引入蝴蝶结、单边蕾丝条或卡片四角像素漩涡角标。
   - **已定版 360° 蔷薇藤蔓边框（`RococoReliefFrame.tsx`）**：基于用户精选素材去底去圆点并将叶片微调为冷薄荷绿，统一包覆做球页左右卡片、小冰箱内框、整本食谱册与 12 张食谱小卡，圆形切面光环同步 crowned 上下蔷薇纹章。
   - **主舞台餐盘底图保持原样**：`/assets/aistudio/____5__65873376.jpg`（粉色蕾丝餐盘与刀叉）不得更换或重绘。
   - **文案定位与情绪金句**：
     - 全站已**彻底去除「早餐 / 早八 / 明早 / 早安 / 晨间」强绑定**，定位为「一个人细心地为自己做好吃的小东西」。
     - 定版文案：**`今天这颗，我要吃个爽(≧∇≦)`**，其中颜文字已用 `<span className="whitespace-nowrap inline-block">(≧∇≦)</span>` 包裹，保证在小红书/抖音/小屏手机上不会拆行断字。
2. **主舞台与核心交互（`MakeView.tsx` + `PlateStage.tsx`）**：
   - 默认展示 **`3D分层` 视图**：用户提供的粉色蕾丝餐盘与刀叉底图 `/assets/aistudio/____5__65873376.jpg` 做 3D 倾斜透视，上方悬浮 `ExplodedStack3D`（强调**超薄压平燕麦皮**与薄抹中层酱，避免厚蛋糕感）；左上角支持切换 `平面盘`（`FlatIllustratedBall`）。
   - 做球页底部**严格只保留 2 个主按钮**：
     - **`制作食材`**：打开食材清单弹窗（含 3D 分层图、按颗/按批克数与开水量、一键复制文本、估算免责声明）。
     - **`立即切开`**（带 `写实版` 角标）：自动播放仪式动画 `gathering → wrapping（保鲜膜包球图） → slicing（天使玫瑰刀 AngelRoseKnife SVG 切开） → revealed（展示棚拍级写实横截面图或精确配色切面）`。
3. **三层食材结构（无表层点缀层）**：
   - 只保留 `01 燕麦皮 (outer)`、`02 中层酱 (middle)`、`03 主夹心 (core)` 三层。
   - **已删除食材**：甜口 `core_rose_jam`（玫瑰花酱）、`core_redbean`（蜜红豆）、`core_mango`（芒果块）。
   - **已新增/替换食材**：甜口 `03 主夹心` 现有 **香蕉段、流心黑巧克力、新鲜蓝莓、低脂奶油奶酪块**。
4. **图片策略**：
   - 所有横截面写实图均**预生成并内置在项目里**，不走后台实时 AI 生图（稳定、零接口成本、方便小红书/微信审核）。
   - 参考了真实燕麦球切面比例（约 5mm 薄层粗颗粒压扁燕麦皮、对半并排切开、饱满内馅）。
5. **免责声明**：
   - 克数与热量均为常见食材均值粗略估算，UI、弹窗及复制清单中均保留 `约` 与 `※ 注：克数与热量按常见食材均值粗略估算，仅作搭配参考，实际请以包装营养表与电子秤为准。`
6. **商业合作预留（对 C 端静默）**：
   - `src/types.ts` 中 `Ingredient.sponsored?: SponsoredSlotConfig` 字段已预留（后续如接火腿肠/酸奶品牌赞助，直接往 `src/data/ingredients.ts` 加一条记录即可），**当前普通用户界面不显示任何广告/合作入口**。
7. **持久化**：
   - 仅使用 `localStorage`（`src/utils/storage.ts`，当前版本 key 为 `oatball_salon_v5_fridge` 与 `oatball_salon_v5_logs`）。

---

## 4. 目录与核心文件地图

```text
/
├── HANDOFF.md                       # 本交接文件
├── index.html                       # HTML 标题/Meta/Google Fonts 入口
├── metadata.json                    # 应用元信息
├── package.json                     # 依赖与脚本
├── vite.config.ts                   # 构建配置（含 src/assets 复制插件）
├── public/assets/
│   ├── aistudio/                    # 上传的原始素材（见第 6 节瘦身清单，现役 3 张底图）
│   └── rococo/                      # 定版蔷薇藤蔓透明素材（3 张共 155KB：rose_corner_tl / rose_crest_top / rose_garland_wide）
└── src/
    ├── main.tsx                     # React 入口
    ├── App.tsx                      # 顶栏/底栏导航、甜咸模式切换、冰箱/日志状态管理
    ├── index.css                    # 粉白/薄荷主题变量、条纹背景、珠光按钮、切开仪式动画
    ├── types.ts                     # 核心 TS 类型（含 SponsoredSlotConfig 预留）
    ├── assets/images/               # 生成的写实图（现役 15 张，见第 6 节瘦身清单）
    ├── data/
    │   ├── ingredients.ts           # 3 层 × 甜咸共 24 种食材配置（单文件维护）
    │   └── recipes.ts               # REAL_PHOTOS 映射、12 款内置食谱、matchCutPhoto 精准匹配、初始冰箱/日记
    ├── utils/
    │   ├── nutrition.ts             # 开水量、克数、热量估算、自动命名、清单文案生成
    │   └── storage.ts               # localStorage 读写（v5）
    └── components/
        ├── MakeView.tsx             # 「做球」主页面 + 食材清单弹窗 + 存入冰箱弹窗
        ├── PlateStage.tsx           # 3D 蕾丝盘/平面盘切换 + 包膜/切开仪式舞台 + 精确切面/相近实拍切换
        ├── ExplodedStack3D.tsx      # 3D 薄层拆解 SVG（含所有主夹心 3D 造型）
        ├── FlatIllustratedBall.tsx  # 平面手绘水粉三层 SVG + 选择器缩略图
        ├── AngelRoseKnife.tsx       # 定制天使翅膀玫瑰花刀 SVG
        ├── HalvedCrossSectionSVG.tsx # 128 种自定义组合 100% 精确配色对半切面 SVG
        ├── RococoReliefFrame.tsx    # 定版 360° 蔷薇藤蔓边框（大卡/食谱小卡/圆形光环）
        ├── RibbonBow.tsx            # 银白四芒星与珍珠分隔链（蝴蝶结已移除；内含 2 个未用旧导出可清理）
        ├── PixelSwirlDecor.tsx      # PastelStar 星星图标（内含未用 CardCornerDecor / PixelSwirl 可清理）
        ├── SalonFrame.tsx           # 蔷薇藤蔓瓷白卡片与珍珠串圆形写实相框
        ├── FridgeView.tsx           # 复古粉彩小冰箱外观 + 冷藏倒计时 + 切开日记弹窗
        └── MenuView.tsx             # 甜咸 12 款食谱目录页（外框与每张小卡均为蔷薇藤蔓）
```

---

## 5. 当前 12 款食谱与内置写实图映射

### 甜口 6 款
| ID | 名称 | 燕麦皮 | 中层酱 | 主夹心 | 切面图文件（`src/assets/images/`） |
| --- | --- | --- | --- | --- | --- |
| `sweet_banana_sesame` | 香蕉黑芝麻燕麦球 | 原味燕麦 | 黑芝麻酱 | 香蕉段 | `oatball_cut_banana_sesame_1798546012737.jpg` |
| `sweet_matcha_chocolate` | 抹茶流心黑巧球 | 抹茶燕麦 | 干噎酸奶 | 流心巧克力 | `oatball_cut_matcha_chocolate_1798546597552.jpg` |
| `sweet_sesame_yogurt_banana` | 黑芝麻酸奶香蕉球 | 黑芝麻皮 | 干噎酸奶 | 香蕉段 | `oatball_cut_sesame_banana_1798546055001.jpg` |
| `sweet_matcha_blueberry` | 抹茶酸奶蓝莓球 | 抹茶燕麦 | 干噎酸奶 | 蓝莓 | `oatball_cut_matcha_blueberry_1798546595850.jpg` |
| `sweet_cocoa_banana` | 可可香蕉燕麦球 | 可可燕麦 | 干噎酸奶 | 香蕉段 | `oatball_cut_cocoa_banana_1798546015459.jpg` |
| `sweet_taro_cheese` | 芋泥奶酪燕麦球 | 原味燕麦 | 芋泥 | 奶酪块 | `oatball_cut_taro_cheese_1798546013378.jpg` |

**额外甜口混搭实拍图（解决南瓜泥无图问题）**：
- 可可燕麦 + 南瓜泥 + 蓝莓：`oatball_cut_cocoa_pumpkin_blueberry_1798547216917.jpg`

### 咸口 6 款
| ID | 名称 | 燕麦皮 | 中层酱 | 主夹心 | 切面图文件（`src/assets/images/`） |
| --- | --- | --- | --- | --- | --- |
| `savory_tomato_ham` | 番茄肉松火腿燕麦球 | 糯燕麦皮 | 番茄酱 | 肉松火腿 | `oatball_cut_tomato_ham_1798546019047.jpg` |
| `savory_seaweed_egg` | 海苔肉松溏心蛋球 | 海苔燕麦 | 酥脆肉松 | 溏心蛋 | `oatball_cut_seaweed_egg_1798546018128.jpg` |
| `savory_yolk_cheese` | 咸蛋黄肉松芝士球 | 咸蛋黄皮 | 酥脆肉松 | 蛋黄芝士 | `oatball_cut_yolk_cheese_1798546054008.jpg` |
| `savory_spicy_tomato_cheese` | 番茄辣松奶酪球 | 番茄辣松皮 | 低脂奶酪 | 肉松火腿 | `oatball_cut_spicy_tomato_cheese_1798547219846.jpg` |
| `savory_sandwich_ball` | 鸡蛋火腿生菜燕麦球 | 糯燕麦皮 | 土豆泥 | 三明治馅 | `oatball_cut_sandwich_ball_1798546086148.jpg` |
| `savory_potato_salad` | 土豆泥沙拉燕麦球 | 糯燕麦皮 | 土豆泥 | 溏心蛋 | `oatball_cut_potato_egg_1798546085971.jpg` |

> 自定义混搭说明：`matchCutPhoto` 会对 13 张内置实拍图做精确三层匹配（3/3 命中标为「同款实拍」）；其余未单独拍摄的自由混搭组合默认展示 `HalvedCrossSectionSVG`「精确配色切面」，并支持一键切换到「相近实拍」且明确提示差异层。

**其他现役过程图（`src/assets/images/`）**：
- `oatball_whole_rolled_1798538329290.jpg`（搓圆后整颗实拍）
- `oatball_wrapped_parcel_1798538330831.jpg`（保鲜膜包紧扭口实拍）

**其他现役 UI 底图（`public/assets/aistudio/`）**：
- `____6__b879497f.jpg`（甜口粉白条纹背景）
- `____7__ec335b54.jpg`（咸口薄荷条纹背景）
- `____5__65873376.jpg`（粉色蕾丝餐盘与刀叉底图）

---

## 6. 资产瘦身与代码审计发现（强烈建议 Codex 上线前清理）

1. **`src/assets/images/` 中有 12 张未被引用的旧图**（现役 15 张，含 13 张切面实拍 + 2 张过程图；以下旧图可安全删除以减小打包体积）：
   - `fridge_meal_prep_1798534706078.jpg`
   - `hero_oat_ball_cut_1798534704783.jpg`
   - `oatball_molten_cut_1798538330284.jpg`
   - `oatball_real_*.jpg`（6 张早期旧版）
   - `recipe_*.jpg`（3 张早期旧版）
2. **`public/assets/aistudio/` 共 36 张历史上传文件，其中 33 张未被代码直接引用**；现役仅 `____5__65873376.jpg`、`____6__b879497f.jpg`、`____7__ec335b54.jpg`（`____8__742e08e3.jpg` 已转绘为 `AngelRoseKnife.tsx` SVG，蔷薇藤蔓素材已裁切去点存入 `public/assets/rococo/` 仅 155KB）。
3. **未用组件导出（可顺手精简）**：
   - `RibbonBow.tsx` 中 `LaceScallopTrim`、`LaceDoilyRing` 已不再使用（保留 `SilverSparkle`、`PearlGarland`）。
   - `PixelSwirlDecor.tsx` 中 `CardCornerDecor`、`PixelSwirl` 已不再使用（保留 `PastelStar`）。
4. **`package.json` & `metadata.json` 残留未用依赖/声明**：
   - `@google/genai`、`express`、`dotenv`、`tsx`、`@types/express` 当前纯前端版本均未实际调用。
   - `metadata.json` 里仍保留 `"MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"`。
5. **`index.html` 文案微小过时**：
   - `<meta name="description">` 中写着「支持甜咸 12 款主流食谱与三套仪式感视觉主题」，现已收敛为粉白/薄荷双色模式，可同步改准确。
6. **字体外部依赖**：
   - `index.html` 引入了 Google Fonts，国内网络 / 小程序 WebView 内可能加载缓慢或失败，建议补齐可靠的中文字体回退栈或移除阻塞性外链。

---

## 7. 建议重点交给 ChatGPT 评审的方向

1. **传播钩子与小红书爆点**：现在「选配料 → 点立即切开 → 展示棚拍横截面」已跑通，是否需要增加一键生成「**可保存/可发笔记的竖版切面食谱卡片图**」（Canvas 合成）？
2. **自定义组合与实拍图体验**：目前 `matchCutPhoto` 已支持 13 张内置实拍图的精确 3/3 匹配（12 款食谱 + 可可南瓜蓝莓），未单独拍摄的自由混搭默认展示 `HalvedCrossSectionSVG`「精确配色切面」并支持切到「相近实拍」；可评估后续是否继续补拍高频混搭。
3. **小工具信息密度与首屏转化**：在 375px 手机视口下，做球页首屏能否直接看到「盘子 + 两个按钮 + 正在选的层」，有没有滚动过长的问题？
4. **数值计算合理性**：目前 `nutrition.ts` 按固定比例（`middle = 0.45 × oatGrams`，`core = 0.65 × oatGrams`）估算；对黑芝麻酱、流心巧克力等高热量密度酱料来说，按 `0.45 / 0.65` 折算克数可能偏多（实际抹一勺黑芝麻酱大约 10–15g），建议评审各食材独立建议克数。
5. **多端部署合规**：面向小红书/抖音/微信小程序时，需检查 `localStorage`、剪贴板 API 降级、底部安全区 `env(safe-area-inset-bottom)`、包体积上限（转 WebP + 清理未用图片）。
6. **后续商业化预留**：评估 `SponsoredSlotConfig` 如何设计才能在不破坏粉白审美的前提下自然接入品牌合作食材。

---

## 8. 给 ChatGPT / Codex 的快捷协作提示词

### 第一步：发给 ChatGPT 做评审
> 这是我的小红书向小工具项目「燕麦球工坊」的交接文档（见 `HANDOFF.md`）。请你作为资深产品经理和前端视觉顾问，从用户体验、小红书传播性、配方与营养口径准确性、移动端首屏布局、以及多端（小红书/抖音/微信小程序）上线风险这五个维度，给我一份**按优先级排序的具体修改清单**，不要改设计方向（保持粉白/薄荷白、零黄调、三层结构、两按钮流程）。

### 第二步：把 ChatGPT 意见 + 代码交给 Codex 执行
> 请先完整阅读 `HANDOFF.md`，严格遵守第 3 节「已锁定的视觉与产品约束」，不要重新引入任何黄色/棕色元素或旧博主昵称。然后按我下面的修改清单逐项实施，顺便清理第 6 节列出的未用图片与过时配置，完成后运行 `npm run lint && npm run build` 校验。

---

## 9. 相对上一版压缩包的变更日志（供 Codex 快速核对）

若你手上已有上一版压缩包，本新版主要改动如下（可直接重点核对这些文件）：

1. **视觉边框全面定版为 360° 蔷薇藤蔓**
   - **新增静态素材** `public/assets/rococo/`（共 155KB）：`rose_corner_tl.png`、`rose_crest_top.png`、`rose_garland_wide.png`（源自用户精选素材，已去白底去圆点，叶片微调为冷薄荷绿，零黄调）。
   - **重写** `src/components/RococoReliefFrame.tsx`：统一实现大卡边框 `RococoCardFrame`、12 张食谱小卡边框 `RococoTileFrame`、圆形切面光环 `RococoPlateHalo`。
   - **调整** `src/components/SalonFrame.tsx`、`src/components/FridgeView.tsx`、`src/components/MenuView.tsx`、`src/components/MakeView.tsx`、`src/index.css`：全部卡片与小冰箱内框、整本食谱册及 12 张小卡均改为 360° 蔷薇藤蔓并加大内边距防文字重叠；**已移除**蝴蝶结、单边蕾丝条及卡片四角像素漩涡角标（`CardCornerDecor`）；临时「边框样式试穿」栏和备选素材已清理完毕。
   - **未动**：用户原粉色蕾丝餐盘刀叉底图 `/assets/aistudio/____5__65873376.jpg`。
2. **文案去早餐化 + 颜文字防断行**
   - **涉及文件**：`src/App.tsx`、`src/components/MakeView.tsx`、`src/components/MenuView.tsx`、`src/components/FridgeView.tsx`、`src/data/ingredients.ts`、`src/data/recipes.ts`。
   - 全站清除「早餐 / 早八 / 明早 / 早安 / 晨间」强绑定词，回归「一个人细心为自己做好吃的」氛围。
   - 主文案定版为 **`今天这颗，我要吃个爽(≧∇≦)`**，`(≧∇≦)` 已用 `whitespace-nowrap inline-block` 包裹防止小屏拆行；`MakeView.tsx` 右卡标题行支持 `flex-wrap`（换行后左对齐）。
3. **写实切面图与自定义混搭匹配（若上一版尚未包含）**
   - 甜口 `03 主夹心` 已将蜜红豆→流心黑巧克力、芒果块→新鲜蓝莓，并补齐对应切面图。
   - 新增 `src/components/HalvedCrossSectionSVG.tsx` + `src/data/recipes.ts` 内 `matchCutPhoto`（含补拍的 `可可+南瓜泥+蓝莓`、`番茄辣松+奶酪`，现役共 13 张切面实拍 + 2 张过程图）。
   - `src/components/PlateStage.tsx`：3/3 命中默认「同款实拍」；未单独拍的混搭默认「精确配色切面」，可切换「相近实拍」并标注差异层。
4. **验证状态**
   - 最新构建（`npm run build`）与 TypeScript 校验（`npm run lint` / `tsc --noEmit`）均已通过，零报错。

