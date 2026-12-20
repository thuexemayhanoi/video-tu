import test from 'node:test';
import assert from 'node:assert/strict';
import {beltLength,referenceLength,stageAt,tangentPath,DURATION} from './model.mjs';
test('mẫu đủ 26 giây, puly chủ động tăng và puly bị động giảm',()=>{
 const a=stageAt(0),b=stageAt(DURATION);
 assert.equal(a.chapter,0);assert.equal(b.chapter,2);
 assert(b.driver>a.driver&&b.driven<a.driven&&b.ratio>a.ratio);
 for(let t=0;t<=DURATION;t+=0.1){const s=stageAt(t);assert(Math.abs(beltLength(s.driver,s.driven)-referenceLength)<1e-8);assert(!/NaN|Infinity/.test(tangentPath(195,210,685,s.driver,s.driven)));}
});
test('tua có tính xác định, mốc ngoài phạm vi được giữ ở đầu/cuối',()=>{
 assert.deepEqual(stageAt(14.25),stageAt(14.25));
 assert.deepEqual(stageAt(-4),stageAt(0));assert.deepEqual(stageAt(999),stageAt(DURATION));
 assert.throws(()=>beltLength(0,25));
});
