import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {chromium,expect} from '@playwright/test';

const files = {
  '/heartbeat.js': [stripTypeScriptTypes(readFileSync(new URL('../../starter/ui/session-heartbeat.ts',import.meta.url),'utf8')), 'text/javascript'],
  '/session-banner-template.js': [stripTypeScriptTypes(readFileSync(new URL('../../starter/ui/session-banner-template.ts',import.meta.url),'utf8')), 'text/javascript'],
  '/heartbeat.css': [readFileSync(new URL('../../starter/ui/session-heartbeat.css',import.meta.url),'utf8'), 'text/css'],
  '/tokens.css': [readFileSync(new URL('../../packages/tokens/dist/styles.css',import.meta.url),'utf8'), 'text/css'],
};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH === 'bundled' ? undefined : (process.env.CHROMIUM_PATH||'/usr/bin/chromium')});
try{
  for(const [language,theme,width] of [['ru-RU','dark',320],['en','light',390],['ru','dark',1280]]){
    const page=await browser.newPage({viewport:{width,height:720},colorScheme:theme});
    await page.clock.install({time:new Date('2040-01-01T00:00:00Z')});
    let health='ok', requests=0, sessionId='fixture-old-session-123456';
    await page.route('https://fixture.example/**',async route=>{
      const path=new URL(route.request().url()).pathname;
      if(files[path])return route.fulfill({contentType:files[path][1],body:files[path][0]});
      if(path==='/api/session/heartbeat'){
        requests++;
        if(health==='offline')return route.abort('failed');
        if(health==='revoked')return route.fulfill({status:401,json:{state:'ended'}});
        if(health==='busy')return route.fulfill({status:503,json:{code:'SERVER_BUSY'}});
        if(health==='degraded')return route.fulfill({status:503,json:{
          state:'degraded',sessionId,expiresAt:Date.parse('2040-01-01T00:00:13Z'),code:'IDENTITY_UNAVAILABLE',
        }});
        return route.fulfill({status:200,json:{state:'ok',sessionId}});
      }
      return route.fulfill({contentType:'text/html',body:`<html lang="${language}" data-theme="${theme}">
        <link rel="stylesheet" href="/tokens.css"><link rel="stylesheet" href="/heartbeat.css">
        <div id="heartbeat-host" data-yws-session-host></div>
        <dialog style="width:260px;max-width:90vw;padding:4px"><div class="yws-dialog-body" style="display:grid"><button>Apply</button></div></dialog>
        <main><textarea aria-label="Draft">Retained local text</textarea><button>Save</button></main>
        <script type="module">
          import {startSessionHeartbeat,freezeSessionDrafts} from '/heartbeat.js';
          startSessionHeartbeat({signInHref:() => '/login?return=%2F',attachTo:innerWidth===390?document.getElementById('heartbeat-host'):null,
            retainEditor:() => !!document.activeElement?.matches('textarea'),
            onExpire:(keep,rejected)=>{
              document.body.dataset.expired=rejected?'rejected':'offline';
              if(keep)freezeSessionDrafts();else document.querySelector('main').hidden=true;
            }});
        </script></html>`});
    });
    try {
      await page.goto('https://fixture.example/');
      const editor=page.getByRole('textbox',{name:'Draft'}),alert=page.getByRole('alert'),timer=page.getByRole('timer');
      await expect.poll(()=>requests).toBe(1);
      health='degraded';
      await page.clock.runFor(5000);
      await expect(alert).toBeVisible();
      await expect(alert).toHaveClass(/yws-banner--error/);
      const styling=await alert.evaluate(node=>{
        const bg=getComputedStyle(node).backgroundColor;
        const swatch=document.createElement('span');
        swatch.style.backgroundColor='var(--yws-color-danger-muted)';
        node.append(swatch);
        const expected=getComputedStyle(swatch).backgroundColor;
        swatch.remove();
        return {bg,expected,within:node.getBoundingClientRect().width <= innerWidth};
      });
      assert.equal(styling.bg,styling.expected);
      assert.equal(styling.within,true);
      assert.equal(await timer.evaluate(node=>node.closest('[role=alert]')!==null),true);
      assert.equal(await timer.getAttribute('aria-live'),'off');
      await expect(timer).toHaveText(/^00:\d{2}$/);
      if (language.startsWith('ru')) await expect(timer).toHaveAccessibleName(/До завершения сессии/);
      await page.evaluate(()=>document.querySelector('dialog').showModal());
      await expect(page.locator('dialog [role=alert]')).toBeVisible();
      assert.equal(await timer.evaluate(node=>{
        const bounds=node.getBoundingClientRect();
        const panel=node.closest('[role=alert]').getBoundingClientRect();
        const button=document.querySelector('dialog button').getBoundingClientRect();
        return bounds.left>=panel.left && bounds.right<=panel.right && bounds.bottom<=panel.bottom &&
          panel.bottom<=button.top && panel.right<=window.innerWidth;
      }),true);
      await page.evaluate(()=>document.querySelector('dialog').close());
      await expect(page.locator('#heartbeat-host [role=alert]')).toBeVisible();
      await alert.evaluate(node=>{window.initialAlert=node;});
      const before=await timer.textContent();
      await page.clock.runFor(1000);
      await expect(timer).not.toHaveText(before);
      assert.equal(await alert.evaluate(node=>window.initialAlert===node),true);
      health='ok';
      await page.clock.runFor(1000);
      await expect(alert).toBeHidden();
      await editor.fill('Draft remains');
      await expect(editor).toBeEditable();
      health='busy';
      await page.clock.runFor(5000);
      const notice=page.getByRole('status');
      await expect(notice).toBeHidden();
      await page.clock.runFor(5000);
      await expect(notice).toBeVisible();
      await expect(notice).toHaveClass(/yws-banner--warning/);
      await expect(alert).toBeHidden();
      assert.equal(await notice.evaluate(node=>node.getBoundingClientRect().width <= Math.min(innerWidth,576)),true);
      await expect(timer).toBeHidden();
      await page.clock.runFor(31_000);
      await expect(editor).toBeEditable();
      await expect(page.locator('body')).not.toHaveAttribute('data-expired', /.+/);
      health='ok';
      await page.clock.runFor(5000);
      await expect(notice).toBeHidden();

      health='offline';
      await page.evaluate(()=>window.dispatchEvent(new Event('offline')));
      await page.clock.runFor(31_000);
      await expect(editor).toBeEditable();
      await expect(timer).toBeHidden();
      assert.equal((await page.context().cookies()).some(cookie=>cookie.name==='yws_expired_session'),false);

      health='revoked';
      await page.clock.runFor(5000);
      await expect(page.locator('body')).toHaveAttribute('data-expired','rejected');
      await expect(editor).toHaveValue('Draft remains');
      await expect(editor).not.toBeEditable();
      const signIn=alert.getByRole('link');
      await expect(signIn).toHaveAttribute('target','_blank');
      await expect(signIn).toHaveAttribute('href','/login?return=%2F');
      await expect(timer).toBeHidden();

      health='ok';
      sessionId='fixture-new-session-123456';
      await page.reload();
      await expect(editor).toBeVisible();
      await expect(alert).toBeHidden();

      health='revoked';
      await page.reload();
      await expect(page.locator('body')).toHaveAttribute('data-expired','rejected');
      await expect(editor).toBeHidden();
      await expect(alert).toBeVisible();
      await expect(timer).toBeHidden();
    } finally {await page.close();}
  }
  console.log('PASS SDK Banner preset in light/dark, integrated timer, recovery, busy and offline session retention, new-session recovery and confirmed revocation with draft');
}finally{await browser.close();}
