import { useEffect, useState } from 'react'
import { BallSize, BallSelection, FlavorMode } from '../types'
import { INGREDIENT_MAP as M, LAYER_META } from '../data/ingredients'
import { encode, decode } from '../utils/relay'
import { tool, version } from '../utils/storage'
import {
  SHARE_TEMPLATES,
  getDefaultTemplateIndex,
  paintShareCard,
  pickRandomTemplateIndex,
} from '../shareCard/shareCardRenderer'

export const encouragement = { shown: false, recipes: new Set<string>() }
type Props = {
  encourage: boolean
  mode: FlavorMode
  selection: BallSelection
  size: BallSize
  name: string
  close: () => void
  parent: string
}

const topics = [
  '燕麦球工坊',
  '干螂球',
  '为健康勇敢了一次',
  '我的身体大小事',
  '小红书小工具',
  '小工具出道大会',
  '繁荣主义',
]

function words(s: BallSelection, code: string, parent: string, style: number) {
  const [outer, mid, core] = LAYER_META.map((l) => M[s[l.key]].shortName)
  const before = decode(parent)
  const key = before && LAYER_META.find((l) => before.selection[l.key] !== s[l.key])?.key
  const swap = before && key ? '把' + M[before.selection[key]].shortName + '换成了' + M[s[key]].shortName : ''
  const comment = [
    swap ? '接了 ' + parent + ' 的燕麦球，' + swap + '！我的配方码 ' + code : '我的燕麦球里塞了' + mid + '和' + core + '！配方码 ' + code,
    '这颗燕麦球我先云吃一口😋 ' + code,
    '这颗燕麦球配' + core + '，你们觉得搭吗？配方码 ' + code,
  ][style]
  const title = ['我给自己捏了颗电子燕麦球', '这颗燕麦球，能不能寄到我家', '这颗燕麦球的夹心你们选什么'][style]
  const body = [
    swap ? swap + '，这颗更对我胃口了！' : '本来只想试试搭配，切开一看还真给我整馋了。',
    '盘子选好了，馅也塞满了，就差从屏幕里拿出来了。',
    '我投' + core + '一票！如果只换一层，你们想换啥？',
  ][style]
  return { comment, title, body: outer + '＋' + mid + '＋' + core + '\n' + body + '\n\n燕麦球工坊 · 配方码 ' + code }
}

export function Card(props: Props) {
  const { selection: s, mode, size, name, close, parent } = props
  const code = encode(mode, s, size)
  const [table, setTable] = useState(() => getDefaultTemplateIndex(mode))
  const [tags, setTags] = useState(() => topics.map((_, i) => i))
  const [style, setStyle] = useState(0)
  const [data, setData] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const [credit, setCredit] = useState(false)
  const [thanks, setThanks] = useState(props.encourage)
  const [guide, setGuide] = useState(false)
  const [draft, setDraft] = useState('')
  const { title, body, comment } = words(s, code, parent, style)

  useEffect(() => {
    setTable(getDefaultTemplateIndex(mode))
  }, [mode])

  function afterSave() {
    if (!encouragement.shown) {
      encouragement.shown = true
      setThanks(true)
    }
  }

  const content =
    body + (tags.length ? '\n' + topics.filter((_, i) => tags.includes(i)).map((t) => '#' + t).join(' ') : '')

  useEffect(() => {
    let active = true
    setMsg('')
    setData('')
    paintShareCard({ mode, selection: s, code, templateIndex: table })
      .then((d) => {
        if (active) setData(d)
      })
      .catch(() => {
        if (active) setMsg('出图失败，请重选餐盘或截图留存。')
      })
    return () => {
      active = false
    }
  }, [code, mode, s.outer, s.middle, s.core, table])

  const canComment = __MINI__ && version >= 9490 && tool?.interactionOpenApi && tool?.writeTempFile
  const canNote = __MINI__ && tool?.postNote

  async function act(kind: string) {
    if (busy || !data) return
    setBusy(true)
    setMsg('')
    try {
      if (!__MINI__) {
        if (kind !== 'save') {
          setDraft(kind)
          return
        }
        const a = document.createElement('a')
        a.href = data
        a.download = '燕麦球-' + code + '-' + SHARE_TEMPLATES[table].label + '.jpg'
        a.click()
        afterSave()
        setMsg('若未弹出下载，可直接截图留存。')
      } else if (kind === 'save') {
        if (version < 9420 || !tool?.saveImageToPhotosAlbum) {
          setMsg('当前环境请截图保留搭配。')
          return
        }
        await tool.saveImageToPhotosAlbum({ filePath: data })
        setMsg('已保存到相册')
        afterSave()
      } else if (kind === 'note') {
        await tool.postNote({
          title,
          content,
          mediaInfo: { image_resources: [{ url: data }] },
          ...(credit && version >= 9620 ? { mentionAuthor: 'template2' } : {}),
        })
      } else {
        const { filePath } = await tool.writeTempFile({ data })
        if (!filePath) throw Error()
        const result = await tool.interactionOpenApi({
          payload: {
            action: 'post_comment',
            content: comment,
            media_bean: [{ media_type: 'image', cover_image_url: filePath }],
            miniToolSnapshotInfo: JSON.stringify({ v: 1, code }),
          },
          saveToAlbum: false,
        })
        if (!result?.routed) setMsg('未确认打开评论区，可保存后自行发图。')
      }
    } catch {
      setMsg('操作未完成。可以留在这里，或截图保存这张卡。')
    } finally {
      setBusy(false)
    }
  }

  function row(label: string, items: string[], value: number, choose: (i: number) => void) {
    return (
      <div className="opts" role="group" aria-label={label}>
        <small>{label}</small>
        {items.map((item, i) => (
          <button key={item} disabled={busy} aria-pressed={value === i} onClick={() => choose(i)}>
            {item}
          </button>
        ))}
      </div>
    )
  }

  if (thanks)
    return (
      <div className="veil" role="dialog" aria-label="给花店老虎打气">
        {guide && (
          <div className="follow-tip" role="status">
            {__MINI__ ? '点右上角「更多」' : '小红书内点右上角「更多」'} ↗
          </div>
        )}
        <div className="paper kindness">
          <button type="button" className="dismiss" aria-label="关闭鼓励卡" onClick={close}>
            ×
          </button>
          {guide ? (
            <>
              <h3>下次一起捏呀 ♡</h3>
              <p>打开右上角「更多」，在花店老虎旁边点「关注」。</p>
              <p>想看下一套餐盘，来我的主页逛逛吧。</p>
              <button className="act" onClick={() => setGuide(false)}>
                我知道啦
              </button>
            </>
          ) : draft ? (
            <>
              <h3>{draft === 'comment' ? '评论草稿预览' : '笔记草稿预览'}</h3>
              {data && <img src={data} className="miniPrint" alt="配图预览" />}
              <p className="previewText">{draft === 'comment' ? comment : title + '\n' + content}</p>
              <p>网页仅供预览，在小红书内可以打开发布页。</p>
              <button className="act" onClick={() => setDraft('')}>
                返回
              </button>
            </>
          ) : (
            <>
              <h3>这颗看着好好吃！</h3>
              <p>
                我是花店老虎，这是我认真做的第一个小工具。
                <br />
                喜欢的话，晒一颗给我看看吧 ♡
              </p>
              {data ? <img src={data} className="miniPrint" alt="我的燕麦球" /> : <small>{msg || '摆盘中…'}</small>}
              {(canComment || !__MINI__) && (
                <button className="act" disabled={!data || busy} onClick={() => act('comment')}>
                  去鼓励 · 晒我的燕麦球
                </button>
              )}
              <div className="opts">
                <button onClick={() => setGuide(true)}>关注花店老虎 ↗</button>
                {(canNote || !__MINI__) && (
                  <button disabled={!data || busy} onClick={() => act('note')}>
                    晒成笔记
                  </button>
                )}
              </div>
              {__MINI__ && canComment && <p>打开评论区会退出工坊，发不发由你决定。</p>}
              {!__MINI__ && <p>网页预览不会实际发布或关注</p>}
              {msg && __MINI__ && <p role="status">{msg}</p>}
              <div className="quiet">
                <button
                  onClick={() => {
                    setMsg('')
                    setThanks(false)
                  }}
                >
                  换盘子和配文
                </button>
                <button onClick={close}>继续玩</button>
              </div>
            </>
          )}
        </div>
      </div>
    )

  return (
    <div className="veil" role="dialog" aria-modal="true" aria-label="选盘晒图">
      <div className="paper prints">
        <div className="bar">
          <strong>给燕麦球挑个盘子</strong>
          <button onClick={close}>关闭</button>
        </div>
        <div className="frame">
          {data ? (
            <img src={data} className="postcard" alt={name + ' · ' + SHARE_TEMPLATES[table].label} />
          ) : (
            <small>{msg || '摆盘中…'}</small>
          )}
        </div>
        <div className="opts" role="group" aria-label="餐盘">
          <small>餐盘</small>
          {SHARE_TEMPLATES.map((tpl, i) => (
            <button key={tpl.id} disabled={busy} aria-pressed={table === i} onClick={() => setTable(i)}>
              {tpl.label}
            </button>
          ))}
          <button
            type="button"
            disabled={busy}
            onClick={() => setTable((prev) => pickRandomTemplateIndex(prev))}
          >
            随机换一盘
          </button>
        </div>
        <details className="captions">
          <summary>评论和笔记配文 · 选话题</summary>
          {row('语气', ['晒搭配', '嘴馋了', '问问大家'], style, setStyle)}
          <h4>评论</h4>
          <p>{comment}</p>
          <h4>笔记</h4>
          <strong>{title}</strong>
          <p>{body}</p>
          <div className="bar">
            <small>
              笔记话题 · 已选 {tags.length}/{topics.length}
            </small>
            <button onClick={() => setTags(tags.length === topics.length ? [] : topics.map((_, i) => i))}>
              {tags.length === topics.length ? '清空' : '全选'}
            </button>
          </div>
          <div className="tags">
            {topics.map((t, i) => (
              <button
                key={t}
                aria-pressed={tags.includes(i)}
                onClick={() => setTags(tags.includes(i) ? tags.filter((k) => k !== i) : [...tags, i])}
              >
                #{t}
              </button>
            ))}
          </div>
          <p>选中的话题会带进笔记正文，可在发布页确认。</p>
          {!__MINI__ && (
            <button
              className="copy"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(title + '\n\n' + content)
                  setMsg('已复制笔记文案')
                } catch {
                  setMsg('可长按文字自行复制')
                }
              }}
            >
              复制笔记文案
            </button>
          )}
        </details>
        {msg && data && <p role="status">{msg}</p>}
        <div className="card-actions">
          <button className="act" disabled={!data || busy} onClick={() => act('save')}>
            {__MINI__ ? '保存图片' : '下载分享卡'}
          </button>
          {canComment && (
            <button className="act" disabled={!data || busy} onClick={() => act('comment')}>
              去评论区接力
            </button>
          )}
        </div>
        {canNote && (
          <div className="bar">
            <button disabled={!data || busy} onClick={() => act('note')}>
              用这张图写笔记 ↗
            </button>
            {version >= 9620 && (
              <label>
                <input type="checkbox" checked={credit} onChange={(e) => setCredit(e.target.checked)} /> 署名 @工具作者
              </label>
            )}
          </div>
        )}
        {canComment && <p>去评论区会关闭工坊，图片和文字先放入草稿。</p>}
      </div>
    </div>
  )
}
