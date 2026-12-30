import { BallSelection, BallSize, FlavorMode } from '../types'
import { getIngredientsByLayer, LAYER_META } from '../data/ingredients'
// Never reorder or recycle IDs. The first digit encodes size + mode.
const sizes:BallSize[]=[40,35,50]
const ids = {
 sweet:[['oat_plain_sweet','oat_matcha_skin','oat_sesame_skin','oat_cocoa_skin'],['mid_dry_yogurt','mid_sesame_sauce','mid_taro_mash','mid_pumpkin_mash'],['core_banana','core_chocolate','core_blueberry','core_cream_cheese']],
 savory:[['oat_savory_plain','oat_seaweed_skin','oat_yolk_skin','oat_tomato_floss_skin'],['mid_ketchup','mid_pork_floss_bed','mid_cheese_spread','mid_potato_salad'],['core_ham_floss','core_soft_egg','core_salted_yolk_cheese','core_sandwich_mix']]
}
export function encode(mode:FlavorMode, selection:BallSelection,size:BallSize){
 return String((mode==='sweet'?1:4)+sizes.indexOf(size))+LAYER_META.map(({key},i)=>ids[mode][i].indexOf(selection[key])+1).join('')
}
export function decode(code:string){
 if(typeof code!=='string'||!/^[1-6][1-4]{3}$/.test(code))return null
 const n=Number(code[0])-1, mode:FlavorMode=n<3?'sweet':'savory'
 const s=ids[mode].map((list,i)=>list[Number(code[i+1])-1])
 if(!LAYER_META.every(({key},i)=>getIngredientsByLayer(key,mode).some(x=>x.id===s[i])))return null
 return {mode,size:sizes[n%3],selection:{outer:s[0],middle:s[1],core:s[2]}}
}
export function snapshotCode(raw:unknown){
 try{
  const x=typeof raw==='string'&&raw.length<=2048?JSON.parse(raw):raw
  return x?.v===1&&decode(x.code)?x.code as string:''
 }catch{return ''}
}
