import { ChilledBall, TastingLog } from '../types'
import {encode,decode,snapshotCode} from './relay'
export const tool=(window as any).xhs?.miniTool
export let version=0
const key='oat_workshop_1'
export type Book={balls:ChilledBall[],logs:TastingLog[]}
export const book:Book={balls:[],logs:[]}
export let canStore=false, received=''
function safe(w:any){
 if(!w)return
 const buttons=w.menuButtons||{}
 const y=Math.max(0,w.safeArea?.top||0,...Object.keys(buttons).map(k=>buttons[k]?.bottom||0))
 if(Number.isFinite(y))document.documentElement.style.setProperty('--top',y+ (y?6:0)+'px')
 const b=w.windowHeight-w.safeArea?.bottom
 if(b>0)document.documentElement.style.setProperty('--bottom',b+'px')
}
function wait<T>(p:Promise<T>){return Promise.race([p,new Promise<never>((_,reject)=>setTimeout(reject,1500))])}
export async function init(){
 let raw:string|null=''
 try{
  if(__MINI__){
   const sync=(window as any).xhs?.launchOptions
   safe(sync?.miniToolEnv?.windowInfo)
   let o:any=sync
   try{if(tool?.getLaunchOptions)o=await wait(tool.getLaunchOptions())||sync}catch{}
   for(const entry of [sync,o]){
    const v=entry?.miniToolEnv?.buildVersion
    if(/^[1-9]\d{6,}$/.test(String(v))&&Number.isSafeInteger(Number(v)))version=Math.floor(Number(v)/1000)
    received=received||snapshotCode(entry?.miniToolSnapshotInfo)||snapshotCode(entry?.miniToolEnv?.miniToolSnapshotInfo)||snapshotCode(entry?.query?.miniToolSnapshotInfo)
   }
   if(version>=9490&&tool?.getWindowInfo){
    const layout=()=>{Promise.resolve().then(()=>tool.getWindowInfo()).then(safe).catch(()=>{})}
    layout();window.addEventListener('resize',layout)
   }
   if(version<9460||!tool?.getStorage||!tool?.setStorage)return
   if(tool.getStorageInfo){
    const meta:any=await wait(tool.getStorageInfo())
    if(Array.isArray(meta?.keys)&&!meta.keys.includes(key)){canStore=true;return}
   }
   const r:any=await wait(tool.getStorage({key}))
   if(r?.data!==null&&typeof r?.data!=='string')return
   raw=r.data
  }else raw=localStorage.getItem(key)
  if(raw){
   const b=JSON.parse(raw)
   if(!Array.isArray(b.balls)||!Array.isArray(b.logs))return
   for(const a of [...b.balls,...b.logs]){
    if(!decode(encode(a.mode,a.selection,a.size))||typeof a.name!=='string'||typeof a.id!=='string'||(a.note!=null&&typeof a.note!=='string')||(a.moodNote!=null&&typeof a.moodNote!=='string'))return
   }
   if(!b.balls.every((a:ChilledBall)=>Number.isInteger(a.remainingCount)&&a.remainingCount>0&&Number.isFinite(a.readyAt)))return
   book.balls=b.balls;book.logs=b.logs
  }
  canStore=true
 }catch{canStore=false}
}
let queue=Promise.resolve(true)
export function persist(state:Book){
 const data=JSON.stringify(state,(field,value)=>field==="image"?undefined:value)
 queue=queue.then(async()=>{
  if(!canStore)return false
  try{
   if(__MINI__){
    const ans:any=await wait(tool.setStorage({key,data}))
    return ans?.errMsg==='setStorage:ok'
   }
   if(!__MINI__) localStorage.setItem(key,data)
   return true
  }catch{canStore=false;return false}
 })
 return queue
}
