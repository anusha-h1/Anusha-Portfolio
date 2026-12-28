import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
await mkdir('.local',{recursive:true})
const browser=await chromium.launch({channel:'msedge',headless:true})
try{
 const errors=[]
 for (const width of [1440,390,820,320]){
 const page=await browser.newPage({viewport:{width,height:width===1440?900:844},reducedMotion:'reduce'})
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 const response=await page.goto(process.env.PREVIEW||'http://127.0.0.1:5174',{waitUntil:'networkidle',timeout:120000})
 assert.equal(response.status(),200)
 await page.waitForSelector('h1')
 await page.evaluate(()=>document.fonts.ready)
 await page.screenshot({path:'.local/view'+width+'.png'})
 assert.equal(await page.locator('main section').count(),8)
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width)
 assert.equal(await page.locator('a[href^="#"]').evaluateAll(links=>links.every(a=>document.querySelector(a.hash))),true)
 const theme=page.getByRole('button',{name:'Toggle color theme'})
 await theme.click()
 await page.waitForSelector('html[data-theme="light"]')
 await theme.click()
 if(width<981)await page.getByRole('button',{name:'Toggle navigation'}).click()
 await page.locator('nav a[href="#projects"]').click()
 const buttons=page.locator('.project button')
 assert.equal(await buttons.count(),4)
 for(const b of await buttons.all()){
 await b.click()
 assert.ok(await page.locator('dialog').isVisible())
 await page.keyboard.press('Escape')
 }
 if(width===1440)await page.locator('#projects').screenshot({path:'.local/projects.png'})
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('a[download]').click()])
 assert.equal(download.suggestedFilename(),'Anusha-Halakeri.pdf')
 assert.equal(await download.failure(),null)
 assert.ok((await page.locator('a[href^="mailto:"]').count())===1)
 console.log(width,'passed')
 await page.close()
 }
 assert.deepEqual(errors,[])
 console.log('No console or page errors')
}finally{await browser.close()}