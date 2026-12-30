import {build} from 'esbuild'
import {parse} from 'acorn'
import {zipSync} from 'fflate'
import fs from 'node:fs'
import postcss from 'postcss'
import autoprefixer from 'autoprefixer'
import tailwindcss from 'tailwindcss'
const {readFileSync: read,writeFileSync:write}=fs
const baseCSS=(await postcss([tailwindcss(),autoprefixer({overrideBrowserslist:['Chrome 61','iOS 14']})]).process(read('src/index.css','utf8'),{from:'src/index.css'})).css
const css=baseCSS.replace(/\.\/pantry\/(\w+\.woff2)/g,(_,name)=>'data:font/woff2;base64,'+read('public/pantry/'+name).toString('base64'))+'\n/* '+read('fonts.txt','utf8').replaceAll('*/','* /')+' */'
const images=fs.readdirSync('public/pantry').filter(f=>!f.endsWith('.woff2')).map(n=>'pantry/'+n)
function embed(s){
 for(const path of images) if(s.includes('./'+path))s=s.split('./'+path).join('data:image/'+(path.endsWith('jpg')?'jpeg':path.endsWith('png')?'png':'webp')+';base64,'+read('public/'+path).toString('base64'))
 return s
}
const html=read('index.html','utf8')
fs.mkdirSync('dist',{recursive:true})
for(const mini of [true,false]){
 const out=await build({entryPoints:['src/main.tsx'],write:false,minify:true,target:['es2017','chrome61'],bundle:true,format:'iife',loader:{'.css':'empty'},define:{'process.env.NODE_ENV':'"production"',__MINI__:String(mini)}})
 const js=out.outputFiles[0].text
 parse(js,{ecmaVersion:2017})
 if(mini){
  const files={'index.html':Buffer.from(html.replace('</head>','<link rel="stylesheet" href="./style.css"></head>').replace('type="module" src="./src/main.tsx"','defer src="./app.js"')),'style.css':Buffer.from(css),'app.js':Buffer.from(js)}
  for(const path of images){ if(!(css+js).includes('./'+path))throw Error(path);files[path]=read('public/'+path) }
  const zip=zipSync(files)
  console.log('ZIP bytes',zip.length,'unpacked',Object.values(files).reduce((n,x)=>n+x.length,0),Object.keys(files).length)
  write('dist/燕麦球工坊-话题版-小红书测试包.zip',zip)
 }else{
  write('dist/燕麦球工坊-话题版-试玩.html',html.replace('</head>',()=>'<style>'+embed(css)+'</style></head>').replace(/<script.*?<\/script>/,()=>'<script>'+embed(js).replace(/<\/script/gi,'<\\/script')+'</script>'))
 }
}
