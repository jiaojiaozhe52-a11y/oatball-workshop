import {useEffect,useState} from 'react'
import {BallSelection,FlavorMode} from '../types'
import {REAL_PHOTOS as P,matchCutPhoto} from '../data/recipes'
export function loadImage(url:string):Promise<HTMLImageElement>{
 return new Promise((ok,fail)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=fail;im.src=url})
}
// Each photographed pair uses a slightly different lens and position. Coordinates
// below are in a common 318-unit proof sheet. The outline follows the oat crust.
type Shot=keyof typeof P
const edges:Partial<Record<Shot,[number,number,number,string]>>={
 bananaSesame:[159,162,286,'M155 154 C155 96 164 49 96 54 C34 57 16 100 17 160 C18 238 48 265 100 270 C164 276 154 231 155 154Z'],
 cocoaBanana:[159,160,248,'M157 155 C156 92 151 64 104 70 C56 75 36 108 36 160 C36 222 68 249 113 249 C159 248 155 211 157 155Z'],
 cocoaPumpkinBlueberry:[159,159,260,'M157 160 Q160 73 116 74 C60 65 29 107 29 162 C30 213 60 250 114 245 Q160 246 157 160Z'],
 matchaBlueberry:[159,160,260,'M157 157 C156 102 164 68 108 69 C61 70 30 103 30 163 C30 222 61 251 109 251 C162 252 156 217 157 157Z'],
 matchaChocolate:[159,158,226,'M159 157 Q160 78 116 81 C77 82 46 110 46 158 C46 204 77 235 117 235 Q161 236 159 157Z'],
 potatoEgg:[159,160,260,'M157 160 Q161 72 113 73 C57 72 29 108 29 160 C30 210 62 248 115 247 Q160 248 157 160Z'],
 sandwichBall:[159,160,254,'M158 161 C158 103 155 63 112 64 C60 65 32 111 32 162 C32 220 61 258 117 257 Q159 259 158 161Z'],
 seaweedEgg:[159,161,291,'M157 166 C158 97 149 59 94 59 C44 60 13 99 13 161 C13 223 43 258 99 262 C153 265 156 231 157 166Z'],
 sesameBanana:[159,164,280,'M157 166 Q158 62 109 64 C48 58 19 106 19 162 C19 221 54 266 105 266 Q160 267 157 166Z'],
 spicyTomatoCheese:[159,160,242,'M158 158 C158 83 147 67 110 69 C67 70 38 103 38 162 C38 215 65 250 116 249 Q161 251 158 158Z'],
 taroCheese:[159,160,290,'M156 160 C157 81 157 44 109 47 C42 51 15 99 15 164 C15 223 49 271 108 274 C162 274 156 226 156 160Z'],
 tomatoHam:[159,159,243,'M158 159 Q159 83 107 81 C65 83 38 118 38 161 C38 203 65 236 115 236 Q158 237 158 159Z'],
 yolkCheese:[159,159,239,'M157 157 Q161 69 115 70 C68 70 40 109 40 159 C40 215 64 249 113 248 C155 248 157 222 157 157Z']
}
const shells:Record<string,[Shot,number,number,number,number]>={
 oat_plain_sweet:['bananaSesame',92,162,55,92],oat_matcha_skin:['matchaBlueberry',101,160,47,75],
 oat_cocoa_skin:['cocoaBanana',101,159,50,77],oat_sesame_skin:['sesameBanana',95,162,56,86],
 oat_savory_plain:['potatoEgg',95,159,57,76],oat_seaweed_skin:['seaweedEgg',91,162,57,82],
 oat_yolk_skin:['yolkCheese',104,158,48,73],oat_tomato_floss_skin:['spicyTomatoCheese',102,159,50,75]
}
const layers=['mid_dry_yogurt','mid_sesame_sauce','mid_taro_mash','mid_pumpkin_mash','mid_ketchup','mid_pork_floss_bed','mid_cheese_spread','mid_potato_salad']
const cores:Record<string,Shot>={core_banana:'bananaSesame',core_blueberry:'matchaBlueberry',core_chocolate:'matchaChocolate',core_cream_cheese:'taroCheese',core_ham_floss:'tomatoHam',core_soft_egg:'seaweedEgg',core_salted_yolk_cheese:'yolkCheese',core_sandwich_mix:'sandwichBall'}
type C=CanvasRenderingContext2D
function organic(x:number,y:number,w:number,h:number,seed:number,k=.83){
 const p=new Path2D()
 const pow=(v:number)=>Math.sign(v)*Math.pow(Math.abs(v),k)
 for(let j=0;j<180;j++){
  const a=j*Math.PI/90,scale=1+.016*Math.sin(a*15+seed)+.012*Math.sin(a*37-seed)+.022*Math.sin(a*5+seed)
  p[j?'lineTo':'moveTo'](x+w*scale*pow(Math.cos(a)),y+scale*h*pow(Math.sin(a)))
 }
 p.closePath();return p
}
function stamp(c:C,img:HTMLImageElement,mask:Path2D){
 c.save();c.shadowColor='rgba(46,12,4,.45)';c.shadowOffsetY=4;c.shadowBlur=9;c.fillStyle='#80543f';c.fill(mask)
 c.clip(mask);c.drawImage(img,0,0,318,318);c.restore()
}
function filling(c:C,im:HTMLImageElement,key:string,x:number,y:number,w:number,h:number,seed:number){
 c.save();c.translate(x,y);c.scale(w/55,h/84)
 function use(cx:number,cy:number,s:number,shape:Path2D){
  c.save();c.scale(s,s);c.translate(-cx,-cy);stamp(c,im,shape);c.restore()
 }
 switch(key){
 case 'core_banana':
  use(90,164,.97,new Path2D('M89 89 C42 89 38 156 84 164 C40 172 49 238 91 238 C135 238 141 174 94 164 C140 156 132 89 89 89Z'));break
 case 'core_chocolate':
  c.rotate(.17*seed);use(123,157,1.25,new Path2D('M99 125 Q114 108 127 125 C132 131 124 137 141 144 C160 150 156 165 141 171 Q128 174 128 188 Q110 205 99 189 C92 179 107 169 99 151 Q94 133 99 125Z'));break
 case 'core_blueberry':
  for(const [i,[bx,by,r,px,py]] of [[75,116,13,-5,-53],[95,134,16,20,-30],[65,151,11,-23,-19],[126,151,15,19,4],[68,190,13,-21,18],[125,192,11,23,39],[105,221,13,-6,54],[100,178,10,-6,1]].entries()){
   c.save();c.translate(px,py);c.rotate(seed*.2+i*.05);use(bx,by,1.34,organic(bx,by,r*.94,r*1.03,i,1));c.restore()
  }break
 case 'core_cream_cheese':use(90,160,1.18,new Path2D('M71 122 Q83 118 99 128 L113 132 Q121 134 116 150 L112 171 Q113 198 96 195 L67 190 Q54 188 62 162 L65 136Z'));break
 case 'core_soft_egg':use(91,161,1.04,organic(91,161,43,59,seed,1));break
 case 'core_ham_floss':use(105,158,1.18,organic(105,158,36,46,seed));break
 case 'core_salted_yolk_cheese':use(113,158,1.28,organic(113,158,31,41,seed));break
 case 'core_sandwich_mix':use(104,160,.83,new Path2D('M104 82 Q151 105 140 159 Q148 205 112 236 Q62 212 69 152 Q65 103 104 82Z'));break
 }
 c.restore()
}
// Render the actual three selected layers, without a nearest-recipe substitution.
async function compose(s:BallSelection,mode:FlavorMode){
 const hit=matchCutPhoto(s,mode)
 const [base,x,y,w,h]=shells[s.outer]
 const shot=hit.isExact?(Object.keys(edges) as Shot[]).find(k=>P[k]===hit.image)!:base
 const [cx,cy,span,edge]=edges[shot]!
 const [crust,spread,core]=await Promise.all([loadImage(P[shot]),hit.isExact?null:loadImage('./pantry/layers.webp'),hit.isExact?null:loadImage(P[cores[s.core]])])
 const canvas=document.createElement('canvas');canvas.width=780;canvas.height=680
 const c=canvas.getContext('2d')!;c.translate(390,340);c.scale(738/span,738/span)
 for(const dir of [1,-1]){
  c.save();c.scale(dir,1);c.translate(-cx,-cy)
  const rim=new Path2D(edge)
  c.clip(rim)
  if(dir===-1){c.save();c.translate(318,0);c.scale(-1,1);c.drawImage(crust,0,0,318,318);c.restore()}
  else c.drawImage(crust,0,0,318,318)
  if(spread&&core){
   const idx=layers.indexOf(s.middle),u=spread.width/2
   const mask=organic(x,y,w,h,dir,.69)
   c.save();c.clip(mask)
   c.drawImage(spread,idx%2*u+12,Math.floor(idx/2)*u+12,u-24,u-24,x-w-8,y-h-8,w*2+16,h*2+16)
   const shade=c.createRadialGradient(x-4,y-10,5,x,y,h)
   shade.addColorStop(0,'#ffffff12');shade.addColorStop(.65,'#63320000');shade.addColorStop(1,'#5020094d')
   c.fillStyle=shade;c.fill(mask)
   c.lineWidth=4;c.strokeStyle='#4d1e0236';c.stroke(mask)
   filling(c,core,s.core,x,y,w,h,dir);c.restore()
  }
  c.restore()
 }
 return canvas
}
const recent=new Map<string,Promise<HTMLCanvasElement>>()
export function cut(s:BallSelection,mode:FlavorMode){
 const id=[s.outer,s.middle,s.core].join('/')
 if(!recent.has(id)){
  if(recent.size>=5)recent.delete(recent.keys().next().value!)
  recent.set(id,compose(s,mode).catch(e=>{recent.delete(id);throw e}))
 }
 return recent.get(id)!
}
export function Cut({s,mode,name}:{s:BallSelection;mode:FlavorMode;name:string}){
 const [url,setUrl]=useState('')
 useEffect(()=>{let on=true
  cut(s,mode).then(pic=>{if(on)setUrl(pic.toDataURL())}).catch(()=>{if(on)setUrl('error')})
  return ()=>{on=false}
 },[s.outer,s.middle,s.core,mode])
 return url==='error'?<small>效果图加载失败，请重试</small>:url?<img className="result-pic" src={url} alt={name+' · 切开效果图'}/>:null
}
