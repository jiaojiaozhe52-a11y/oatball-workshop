import {build} from 'esbuild'
import assert from 'node:assert/strict'
const code=(await build({stdin:{contents:`
 export * from './src/utils/relay'; export * from './src/data/ingredients'; export * from './src/data/recipes';export * from './src/utils/nutrition';export * from './src/data/campaign';
`,resolveDir:process.cwd()},bundle:true,format:'esm',write:false})).outputFiles[0].text
const api=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'))
const used=new Set()
let exact=0
for (const m of ['sweet','savory']){
 const [a,b,c]=api.LAYER_META.map(k=>api.getIngredientsByLayer(k.key,m))
 for(const i of a)for(const j of b)for(const k of c){
  const s={outer:i.id,middle:j.id,core:k.id}
  if(api.matchCutPhoto(s,m).isExact)exact++
  for(const size of [35,40,50]){
   const id=api.encode(m,s,size)
   assert(!used.has(id));used.add(id)
   assert.deepEqual(api.decode(id),{mode:m,size,selection:s})
   assert(api.calculateBallMacros(s,size).kcal>0)
   for(const a of api.calculateIngredientsAmount(s,size,12))assert.equal(a.totalGrams,12*a.gramsPerBall)
  }
 }
}
assert.equal(used.size,384);assert.equal(exact,13);assert.equal(api.CURATED_RECIPES.length,12)
for(const r of api.CURATED_RECIPES)assert(api.matchCutPhoto(r.selection,r.mode).isExact)
for(const s of ['0000','1119','01','9999','abcd',null,1234])assert.equal(api.decode(s),null)
assert.equal(api.snapshotCode('{"v":1,"code":"1213"}'),'1213')
assert.equal(api.snapshotCode('{"v":3,"code":"1213"}'),'')
assert.equal(api.activeTheme(),null)
const demo={startsAt:'2027-01-01T00:00:00+08:00',endsAt:'2027-02-01T00:00:00+08:00'}
assert(api.activeTheme(demo,Date.parse(demo.startsAt)));assert(!api.activeTheme(demo,Date.parse(demo.endsAt)))
console.log('384 unique roundtrips, 13 exact mockups, 12 presets, malformed input, campaign window OK')
