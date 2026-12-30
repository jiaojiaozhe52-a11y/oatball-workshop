import { useEffect, useState } from 'react';
import {
  ProposalId,
  ProposalTheme,
  renderAllShareProposals,
  SAMPLE_RECIPES,
  SampleRecipeId,
  SHARE_PROPOSALS,
} from '../sharePreview/shareProposals';
import { buildZipBlob, dataUrlToBytes, ZipEntryInput } from '../sharePreview/zipBuilder';

type PreviewScale = 'full' | 'feed';

const OFFLINE_FONT_CSS = `
@font-face {
  font-family: 'Salon';
  src: url('./handoff-pack/fonts/ShareSalon.woff2') format('woff2');
  font-style: normal;
  font-weight: 400;
  font-display: swap;
}
@font-face {
  font-family: 'ShareSerif';
  src: url('./handoff-pack/fonts/ShareSerif.woff2') format('woff2');
  font-style: italic;
  font-weight: 600;
  font-display: swap;
}
@font-face {
  font-family: 'SharePrint';
  src: url('./handoff-pack/fonts/SharePrint.woff2') format('woff2');
  font-style: normal;
  font-weight: 500 700;
  font-display: swap;
}
@font-face {
  font-family: 'ShareSans';
  src: url('./handoff-pack/fonts/ShareSans.woff2') format('woff2');
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
}
`;

const STATIC_HANDOFF_FILES: { url: string; zipPath: string }[] = [
  { url: './handoff-pack/src/components/Card.tsx', zipPath: '01-正式代码/Card.tsx' },
  {
    url: './handoff-pack/src/shareCard/shareCardRenderer.ts',
    zipPath: '01-正式代码/shareCardRenderer.ts',
  },
  {
    url: './pantry/share_u1_stripe_pink.webp',
    zipPath: '02-定稿底图-放到public-pantry/share_u1_stripe_pink.webp',
  },
  {
    url: './pantry/share_u2_gingham_pink.webp',
    zipPath: '02-定稿底图-放到public-pantry/share_u2_gingham_pink.webp',
  },
  {
    url: './pantry/share_u3a_cocoa_strawberry.webp',
    zipPath: '02-定稿底图-放到public-pantry/share_u3a_cocoa_strawberry.webp',
  },
  {
    url: './pantry/share_u4_stripe_sage.webp',
    zipPath: '02-定稿底图-放到public-pantry/share_u4_stripe_sage.webp',
  },
  { url: './handoff-pack/fonts/ShareSerif.woff2', zipPath: '03-离线字体/ShareSerif.woff2' },
  { url: './handoff-pack/fonts/SharePrint.woff2', zipPath: '03-离线字体/SharePrint.woff2' },
  { url: './handoff-pack/fonts/ShareSans.woff2', zipPath: '03-离线字体/ShareSans.woff2' },
  { url: './handoff-pack/fonts/ShareSalon.woff2', zipPath: '03-离线字体/ShareSalon.woff2' },
  { url: './handoff-pack/fonts/share-fonts.css', zipPath: '03-离线字体/share-fonts.css' },
  { url: './handoff-pack/fonts/FONTS-README.md', zipPath: '03-离线字体/FONTS-README.md' },
  { url: './handoff-pack/fonts/charset-manifest.txt', zipPath: '03-离线字体/charset-manifest.txt' },
  {
    url: './handoff-pack/fonts/original/GreatVibes-Regular.ttf',
    zipPath: '03-离线字体/original/GreatVibes-Regular.ttf',
  },
  {
    url: './handoff-pack/fonts/original/CormorantGaramond-Italic-Variable.ttf',
    zipPath: '03-离线字体/original/CormorantGaramond-Italic-Variable.ttf',
  },
  {
    url: './handoff-pack/fonts/original/CormorantGaramond-SemiBoldItalic-subset.ttf',
    zipPath: '03-离线字体/original/CormorantGaramond-SemiBoldItalic-subset.ttf',
  },
  {
    url: './handoff-pack/fonts/original/NotoSerifSC-SemiBold-subset.ttf',
    zipPath: '03-离线字体/original/NotoSerifSC-SemiBold-subset.ttf',
  },
  {
    url: './handoff-pack/fonts/original/NotoSansSC-Regular-subset.ttf',
    zipPath: '03-离线字体/original/NotoSansSC-Regular-subset.ttf',
  },
  {
    url: './handoff-pack/fonts/original/NotoSansSC-Medium-subset.ttf',
    zipPath: '03-离线字体/original/NotoSansSC-Medium-subset.ttf',
  },
  {
    url: './handoff-pack/fonts/original/NotoSansSC-SemiBold-subset.ttf',
    zipPath: '03-离线字体/original/NotoSansSC-SemiBold-subset.ttf',
  },
  { url: './handoff-pack/HANDOFF-UPDATE.md', zipPath: 'HANDOFF-变更记录.md' },
];

const REFERENCE_EXPORT_NAMES: { id: ProposalId; filename: string }[] = [
  { id: 'stripe_pink', filename: '04-最终定稿效果图对照/01-1213-配色1-晨光粉纹.jpg' },
  { id: 'gingham_pink', filename: '04-最终定稿效果图对照/02-1213-配色2-宝宝粉格.jpg' },
  { id: 'cocoa_strawberry', filename: '04-最终定稿效果图对照/03-1213-配色3A-烤饼干奶咖.jpg' },
  { id: 'stripe_sage', filename: '04-最终定稿效果图对照/04-1213-配色4-鼠尾草绿.jpg' },
];

export default function ShareCardPreviewStudio() {
  const [sampleId, setSampleId] = useState<SampleRecipeId>('1213');
  const [activeThemeId, setActiveThemeId] = useState<ProposalId>('stripe_pink');
  const [imagesBySample, setImagesBySample] = useState<
    Partial<Record<SampleRecipeId, Partial<Record<ProposalId, string>>>>
  >({});
  const [error, setError] = useState('');
  const [zipStatus, setZipStatus] = useState('');
  const [zipBusy, setZipBusy] = useState(false);
  const [scaleMode, setScaleMode] = useState<PreviewScale>('full');

  const images = imagesBySample[sampleId] ?? {};
  const activeSample = SAMPLE_RECIPES.find((r) => r.id === sampleId) ?? SAMPLE_RECIPES[0];

  useEffect(() => {
    let mounted = true;
    const oldRemote = document.getElementById('share-preview-google-fonts');
    if (oldRemote) oldRemote.remove();

    if (!document.getElementById('share-preview-offline-fonts')) {
      const style = document.createElement('style');
      style.id = 'share-preview-offline-fonts';
      style.textContent = OFFLINE_FONT_CSS;
      document.head.appendChild(style);
    }

    const timer = window.setTimeout(() => {
      renderAllShareProposals(sampleId)
        .then((res) => {
          if (mounted) {
            setError('');
            setImagesBySample((prev) => ({ ...prev, [sampleId]: res }));
          }
        })
        .catch((err) => {
          if (mounted) setError(err instanceof Error ? err.message : '样张渲染失败');
        });
    }, 120);

    return () => {
      mounted = false;
      window.clearTimeout(timer);
    };
  }, [sampleId]);

  function handleSelectSample(recId: SampleRecipeId) {
    setSampleId(recId);
    const spec = SAMPLE_RECIPES.find((r) => r.id === recId);
    if (spec) setActiveThemeId(spec.defaultThemeId);
  }

  function handleRandomBackground() {
    const others = SHARE_PROPOSALS.filter((item) => item.id !== activeThemeId);
    const picked = others[Math.floor(Math.random() * others.length)] ?? SHARE_PROPOSALS[0];
    setActiveThemeId(picked.id);
  }

  function downloadSample(id: ProposalId, title: string) {
    const dataUrl = images[id];
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `燕麦球-${sampleId}-${id}-${title}.jpg`;
    a.click();
  }

  async function downloadCompleteHandoffZip() {
    if (zipBusy) return;
    setZipBusy(true);
    setZipStatus('正在打包代码、4 张 WebP 底图、离线字体与 4 张 1213 对照效果图…');
    try {
      const rendered1213 =
        imagesBySample['1213'] &&
        REFERENCE_EXPORT_NAMES.every((item) => Boolean(imagesBySample['1213']?.[item.id]))
          ? (imagesBySample['1213'] as Record<ProposalId, string>)
          : await renderAllShareProposals('1213');

      const fetchedEntries: ZipEntryInput[] = await Promise.all(
        STATIC_HANDOFF_FILES.map(async (file) => {
          const resp = await fetch(file.url);
          if (!resp.ok) throw new Error(`读取文件失败：${file.zipPath}`);
          return {
            path: file.zipPath,
            data: new Uint8Array(await resp.arrayBuffer()),
          };
        }),
      );

      const referenceEntries: ZipEntryInput[] = REFERENCE_EXPORT_NAMES.map((ref) => ({
        path: ref.filename,
        data: dataUrlToBytes(rendered1213[ref.id]),
      }));

      const zipBlob = buildZipBlob([...fetchedEntries, ...referenceEntries]);
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'oatball-share-card-handoff.zip';
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      setZipStatus(
        `已完成打包下载：oatball-share-card-handoff.zip（共 ${fetchedEntries.length + referenceEntries.length} 个文件）`,
      );
    } catch (err) {
      setZipStatus(err instanceof Error ? err.message : 'ZIP 打包失败，请重试');
    } finally {
      setZipBusy(false);
    }
  }

  function renderCard(item: ProposalTheme) {
    const dataUrl = images[item.id];
    const isSelected = item.id === activeThemeId;
    return (
      <article
        key={item.id}
        onClick={() => setActiveThemeId(item.id)}
        className={`flex cursor-pointer flex-col justify-between rounded-2xl border bg-white p-4 transition ${
          isSelected
            ? 'border-[#8f4c63] ring-2 ring-[#8f4c63]/20 shadow-[0_12px_34px_rgba(94,61,74,0.12)]'
            : 'border-[#eadde2] shadow-[0_8px_28px_rgba(79,56,66,0.06)] hover:border-[#d5b9c4]'
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-medium tracking-wide text-[#9e6a7c]">
              {item.codeLabel}
            </span>
            <span className="text-[11px] text-[#8d7981]">
              {isSelected ? '当前默认 / 选中模板' : '1080 × 1440 JPEG'}
            </span>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#36242c]">{item.title}</h3>
            <p className="text-xs text-[#806b73]">{item.subtitle}</p>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#efe4e8] bg-[#f7f2f4] aspect-[3/4] flex items-center justify-center">
            {dataUrl ? (
              <img
                src={dataUrl}
                alt={`${item.codeLabel} ${item.title} ${sampleId}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-xs text-[#9c878f]">
                离线字体 Canvas 实时合成 {sampleId} 样张中…
              </span>
            )}
          </div>

          <p className="text-sm leading-relaxed text-[#58444c]">{item.pitch}</p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#f3eaee] pt-3">
          <span className="text-[11px] text-[#927d85]">{item.aspectNote}</span>
          <button
            type="button"
            disabled={!dataUrl}
            onClick={(e) => {
              e.stopPropagation();
              downloadSample(item.id, item.title);
            }}
            className="shrink-0 rounded-lg bg-[#5e3d4a] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#492e39] disabled:opacity-45"
          >
            下载 1080×1440
          </button>
        </div>
      </article>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcf9fa] text-[#3a2a31] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-col gap-4 border-b border-[#eadde2] pb-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <div className="text-xs tracking-[0.18em] text-[#9b6c7d] uppercase">
              Final Handoff Package · Offline WOFF2 Verified · Export Ready for ChatGPT
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#35232b] sm:text-3xl">
              燕麦球工坊 · 分享卡终版交付中心
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#6b555e]">
              当前预览已全部切换为本地离线 <strong className="font-semibold text-[#3f2c34]">WOFF2 字体子集</strong>（不依赖外网 Google Fonts），三层名称已统一为{' '}
              <strong className="font-semibold text-[#3f2c34]">外皮 / 中层 / 夹心</strong>。下方可一键下载转交给 ChatGPT 的完整 ZIP 交付压缩包。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={zipBusy}
              onClick={downloadCompleteHandoffZip}
              className="rounded-lg bg-[#7d3f56] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#642f43] disabled:opacity-50"
            >
              {zipBusy ? '正在生成 ZIP…' : '下载完整交付 ZIP（给 ChatGPT）'}
            </button>
            <button
              type="button"
              onClick={() => setScaleMode('full')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                scaleMode === 'full'
                  ? 'bg-[#4f3842] text-white shadow-sm'
                  : 'border border-[#decdd4] bg-white text-[#5d4750] hover:bg-[#faf2f5]'
              }`}
            >
              四套定稿 2×2 预览
            </button>
            <button
              type="button"
              onClick={() => setScaleMode('feed')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                scaleMode === 'feed'
                  ? 'bg-[#4f3842] text-white shadow-sm'
                  : 'border border-[#decdd4] bg-white text-[#5d4750] hover:bg-[#faf2f5]'
              }`}
            >
              小红书双列缩略图
            </button>
            <a
              href="./"
              className="rounded-lg border border-[#e3d4da] bg-white px-3.5 py-2 text-sm text-[#765d67] hover:bg-[#faf2f5]"
            >
              返回原应用
            </a>
          </div>
        </header>

        {zipStatus && (
          <div className="rounded-xl border border-[#dec6cf] bg-[#fff7fa] px-4 py-3 text-xs text-[#5b3443]">
            {zipStatus}
          </div>
        )}

        <section className="flex flex-col gap-3 rounded-2xl border border-[#eadde2] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#8d6171]">
              按甜/咸自动匹配默认盘 + 动态切面联动预览：
            </div>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_RECIPES.map((rec) => {
                const active = rec.id === sampleId;
                return (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => handleSelectSample(rec.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-[#5e3d4a] text-white shadow-sm'
                        : 'border border-[#e3d4da] bg-[#fcf9fa] text-[#5d4750] hover:bg-[#f5ebf0]'
                    }`}
                  >
                    {rec.label}
                  </button>
                );
              })}
            </div>
            <div className="text-xs text-[#7c666f]">
              当前预览：<strong className="text-[#4a323b]">N° {activeSample.code}</strong> · {activeSample.shortDesc}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={handleRandomBackground}
              className="rounded-lg border border-[#cdaab8] bg-[#faf2f5] px-4 py-2 text-xs font-medium text-[#5e3d4a] transition hover:bg-[#f2e3e9]"
            >
              随机换一盘
            </button>
          </div>
        </section>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            渲染出错：{error}
          </div>
        )}

        {scaleMode === 'full' ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SHARE_PROPOSALS.map(renderCard)}
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs text-[#7c666f]">
              模拟小红书发现页双列缩略图（当前配方：{activeSample.label}）。
            </p>
            <div className="mx-auto max-w-md rounded-3xl border border-[#e7d8de] bg-[#f5f5f5] p-3.5 shadow-inner">
              <div className="mb-3 flex items-center justify-between px-1 text-xs text-[#8c8c8c]">
                <span>小红书首页发现页 · 四套定稿模板</span>
                <span>3:4 竖版</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {SHARE_PROPOSALS.map((item) => {
                  const dataUrl = images[item.id];
                  return (
                    <div key={item.id} className="overflow-hidden rounded-xl bg-white shadow-sm">
                      <div className="aspect-[3/4] w-full bg-[#faf6f7]">
                        {dataUrl && (
                          <img
                            src={dataUrl}
                            alt={`${item.title} ${sampleId}`}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="space-y-1 p-2">
                        <div className="line-clamp-2 text-[11px] font-medium leading-snug text-[#222]">
                          {item.title} · {activeSample.code}
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-[#888]">
                          <span>燕麦球工坊</span>
                          <span>♡ 128</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
