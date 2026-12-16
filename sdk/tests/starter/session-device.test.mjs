import test from 'node:test';
import assert from 'node:assert/strict';
import {sessionDeviceLabel} from '../../starter/auth/session-device.ts';
test('device labels are compact, prefer specific browser names, and never echo arbitrary input', ()=>{
 for(const [ua,expected] of [
  ['Mozilla/5.0 (Windows NT 10.0) Chrome/125.0 Safari/537.36 Edg/125.0','Edge · Windows'],
  ['Mozilla/5.0 (iPhone; CPU iPhone OS like Mac OS X) CriOS/120.0 Safari/604.1','Chrome · iPhone'],
  ['Mozilla/5.0 (Linux; Android 15) Chrome/120.0 SamsungBrowser/25.0','Samsung Internet · Android'],
  ['Mozilla/5.0 (Macintosh; Intel Mac OS X) Version/17.0 Safari/605.1.15','Safari · macOS'],
  ['Mozilla/5.0 (X11; Linux x86_64) Firefox/130.0','Firefox · Linux'],
  ['<img src=x>',null],['',null],[undefined,null]
 ]) assert.equal(sessionDeviceLabel(ua),expected);
});
