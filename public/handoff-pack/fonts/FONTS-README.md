# 分享卡离线字体说明与授权档案（可直接合并入 fonts.txt）

## 1. 字体列表与对应排版位置

| CSS 字体名 | 文件名 | 原始开源字体 | 字重 / 样式 | 授权协议 | 本压缩包附带 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Salon`（原工程已有） | `./pantry/Salon.woff2` | Great Vibes | 400 Normal | SIL Open Font License 1.1 (OFL-1.1) | 附 `GreatVibes-Regular.ttf` 原字体及 `ShareSalon.woff2` |
| `ShareSerif`（新增） | `./pantry/ShareSerif.woff2` | Cormorant Garamond | 600 Italic | SIL Open Font License 1.1 (OFL-1.1) | 已制好 WOFF2 子集 + `CormorantGaramond-Italic-Variable.ttf` 原字体 + `CormorantGaramond-SemiBoldItalic-subset.ttf` |
| `SharePrint`（新增） | `./pantry/SharePrint.woff2` | Noto Serif SC (Noto Serif CJK) | 600 SemiBold | SIL Open Font License 1.1 (OFL-1.1) | 已制好 WOFF2 子集 + `NotoSerifSC-SemiBold-subset.ttf` |
| `ShareSans`（新增） | `./pantry/ShareSans.woff2` | Noto Sans SC (Noto Sans CJK) | 400..600 Variable | SIL Open Font License 1.1 (OFL-1.1) | 已制好 WOFF2 子集 + 400 / 500 / 600 `.ttf` 子集 |

---

## 2. 实际排版调用点对照（严禁随意改动字号或字重）

- **`Atelier d’Avoine`**：`82px "Salon", cursive`（坐标 `x=706, y=178`）
- **`燕麦球工坊   /   今日手作手记`**：`600 25px "SharePrint", serif`（坐标 `x=706, y=232`）
- **`N° ${code}   ·   ${theme.englishSub}`**：`italic 600 26px "ShareSerif", Georgia, serif`（坐标 `x=706, y=290`）
- **硫酸纸卡标题 `Recette · 3 Couches`**：`italic 600 21px "ShareSerif", Georgia, serif`
- **硫酸纸卡右标 `配方码 ${code}`**：`600 19px "ShareSans", sans-serif`
- **三层标签 `外皮` / `中层` / `夹心`**：`500 20px "ShareSans", sans-serif`
- **24 种食材 `shortName`**：`600 23px "SharePrint", serif`
- **底部品牌 `燕麦球工坊`**：`600 19px "SharePrint", serif`
- **底部标识 `AI 生成示意`**：`400 17px "ShareSans", sans-serif`

---

## 3. 各 WOFF2 子集已内置字符完整清单（100% 实测覆盖）

### A. `ShareSerif.woff2`（Cormorant Garamond 600 Italic，13.5 KB）
```text
ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 ·°’'-.,:/&+()
```
覆盖范围：
- `Recette · 3 Couches`
- `N°`、`·`、数字 `0–9`
- `With Iced Latte`、`With Iced Matcha`、`With Strawberry Milk`

### B. `SharePrint.woff2`（Noto Serif SC 600 SemiBold，18.2 KB）
```text
/0123456789AI·三中丸(无)云今以位作全切制加原味咸品图坊块奶子实定工巧干心意手打方朱果柠松柑泥浆烤焙牛生球甘甜用皮示糖红肉蓝芝莓蛋西豆酥酱麦麻黄黑齿
```
完整对应文案：
- 标题与署名：`燕麦球工坊`、`今日手作手记`、`/`
- 全部 24 个 `shortName`：
  `原味燕麦`、`抹茶燕麦`、`黑芝麻皮`、`可可燕麦`、`糯燕麦皮`、`海苔燕麦`、`咸蛋黄皮`、`番茄辣松皮`、
  `干噎酸奶`、`黑芝麻酱`、`芋泥`、`南瓜泥`、`番茄酱`、`酥脆肉松`、`低脂奶酪`、`土豆泥`、
  `香蕉段`、`流心巧克力`、`蓝莓`、`奶酪块`、`肉松火腿`、`溏心蛋`、`蛋黄芝士`、`三明治馅`
- 备用回退字：`外皮中层夹心配方码生成示意·0123456789AI`

### C. `ShareSans.woff2`（Noto Sans SC 400..600，7.8 KB）
```text
/0123456789AI·中夹层心成方生皮示码配
```
完整对应文案：
- `配方码 0123456789`
- `外皮`、`中层`、`夹心`
- `AI 生成示意`

> **原始来源说明**：  
> - Great Vibes：https://github.com/google/fonts/tree/main/ofl/greatvibes（OFL-1.1）  
> - Cormorant Garamond：https://github.com/google/fonts/tree/main/ofl/cormorantgaramond（OFL-1.1）  
> - Noto Serif SC / Noto Sans SC：Google Fonts Noto CJK 开源字体家族（OFL-1.1）
