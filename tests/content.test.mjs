import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..');
const cfg=JSON.parse(readFileSync(resolve(root,'content/config.json'),'utf8'));
test('fixed content configuration and signature',()=>{
  assert.equal(cfg.signature,'Ellie');
  assert.equal(cfg.photos.length,4);
  assert.equal(cfg.greetings.length,29);
  assert.equal(new Set(cfg.greetings).size,29);
});
test('rendered static website',()=>{
  const file=resolve(root,'public/index.html');
  if(!existsSync(file)) return;
  const html=readFileSync(file,'utf8');
  assert.match(html,/ELLIECanopy/);
  assert.match(html,/__ELLIE_FIXED/);
  assert.match(html,/TEXTURE_2D_ARRAY,S,33/);
  assert.match(html,/get room\(\)\{return 33-/);
  assert.match(html,/cards:this\.#x\(this\.#l\.cards,13,\[3,3,3,4\],1,33\)/);
  assert.match(html,/感谢71老师/);
  assert.match(html,/signature-Ellie/);
  assert.doesNotMatch(html,/fetch\(['"]\/api\/share/);
  assert.doesNotMatch(html,/<button(?![^>]*(?:hidden|disabled))[^>]*data-action="(?:upload|share|greeting|remove|track|default-track)"/);
});
