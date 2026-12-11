import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:5173/');await page.locator('.home-carousel').waitFor();
 await page.emulateMedia({reducedMotion:'reduce'});
 const sidebar=page.locator('.home-sidebar');
 await page.setViewportSize({width:1440,height:950});
 const workspace=sidebar.locator('.site-team-nav');
 const toggle=workspace.getByRole('button');
 assert.equal(await toggle.getAttribute('aria-expanded'),'false');
 await toggle.click();
 const desktopLinks=await sidebar.getByRole('link').allTextContents();
 for(const viewport of [{width:320,height:568},{width:667,height:375},{width:768,height:700}]){
  await page.setViewportSize(viewport);
  await page.getByRole('button',{name:'Open menu',exact:true}).click();
  await sidebar.waitFor({state:'visible'});
  await toggle.click();
  assert.equal(await workspace.locator('.workspace-links').evaluate(el=>el.inert && el.clientHeight===0),true);
  await toggle.click();
  assert.deepEqual(await sidebar.getByRole('link').allTextContents(),desktopLinks);
  await sidebar.evaluate(el=>{el.scrollTop=0});
  await page.mouse.move(100,viewport.height/2);
  await page.mouse.wheel(0,2000);
  await page.waitForFunction(()=>{const el=document.querySelector('.home-sidebar');return el.scrollHeight-el.clientHeight-el.scrollTop<2});
  const bottom=await sidebar.locator('.home-sidebar-bottom').boundingBox();
  assert.ok(bottom&&bottom.y+bottom.height<=viewport.height, 'Sidebar footer fits inside the viewport when scrolled');
  await sidebar.getByRole('button',{name:'Display settings'}).click();
  await page.getByRole('button',{name:'Close settings',exact:true}).click();
  await sidebar.waitFor({state:'hidden'});
 }
 assert.deepEqual(errors,[]);console.log('PASS: sidebar scrolling, display settings, and navigation parity.');
}finally{await browser.close()}
