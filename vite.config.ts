import {defineConfig} from 'vite'
import tailwindcss from '@tailwindcss/vite'
const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '')
const base = origin ? new URL(origin).origin : ''
export default defineConfig({
 plugins:[tailwindcss(),{
 name:'site-urls',
 transformIndexHtml(html){
 return html.replace('/preview.png',base+'/preview.png').replace('<!--canonical-->',base? `<link rel="canonical" href="${base}/"><meta property="og:url" content="${base}/">`:'')
 },
 generateBundle(){
 this.emitFile({type:'asset',fileName:'robots.txt',source:'User-agent: *\nAllow: /\n'+(base?'Sitemap: '+base+'/sitemap.xml\n':'')})
 this.emitFile({type:'asset',fileName:'sitemap.xml',source:`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${base?'<url><loc>'+base+'/</loc></url>':''}</urlset>`})
 }
 }]
})