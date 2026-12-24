import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import vm from 'node:vm';
test('33 distinct cards, with four photographs spaced around the tree',async()=>{
 const CONFIG=JSON.parse(readFileSync('content/config.json','utf8'));
 assert.deepEqual(readdirSync('content/media/photos').sort(),CONFIG.photos.map(p=>p.file.split('/').pop()));
 const noop=()=>{};
 const context={createLinearGradient:()=>({addColorStop:noop}),fillRect:noop,strokeRect:noop,fillText:noop,measureText:s=>({width:s.length*48})};
 const sandbox={CONFIG,document:{createElement:()=>({getContext:()=>context,toBlob:cb=>cb(new Blob(['card'],{type:'image/png'}))})},
 fetch:async path=>({ok:true,blob:async()=>new Blob([readFileSync(path)])})};
 vm.runInNewContext(readFileSync('src/fixed-content.js','utf8'),sandbox);
 const {cards,track}=await sandbox.__ELLIE_FIXED;
 assert.equal(cards.length,33);
 assert.equal(new Set(cards.map(c=>c.id)).size,33);
 assert.deepEqual(Array.from(cards.keys()).filter(i=>cards[i].id.startsWith('photo-')),[0,8,17,25]);
 assert.equal(cards.filter(c=>c.blob.type==='image/png').length,29);
 assert.ok(track.size>0);
});
