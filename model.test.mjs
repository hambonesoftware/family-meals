import test from 'node:test';import assert from 'node:assert/strict';import {family,normalize,calibrate,week,recommend,shift} from './model.mjs';
const names=['Spaghetti','Baked Ziti','Tacos','Chicken Soup','Butter Chicken','Breakfast','Honey Garlic Chicken','Pork Chops','Kabobs + Rice','Grilled Chicken'];const history=normalize(Array.from({length:140},(_,i)=>({date:shift('2025-01-01',i),meal:names[i%names.length],confidence:1})));
test('side variations group together',()=>assert.equal(family('Honey Garlic Chicken, Rice, Cabbage'),family('Honey Garlic Chicken, Rice, Broccoli')));
test('no history returns null',()=>assert.equal(recommend([],'2026-01-01',calibrate([]).weights),null));
test('calibration returns finite scores',()=>{const f=calibrate(history);assert.ok(f.holdout>0);assert.ok(Number.isFinite(f.holdoutLoss))});
test('seven different dinners and preserved lock',()=>{const w=calibrate(history).weights;const locked={date:'2026-01-01',meal:'Tacos',family:'Tacos'};const plan=week(history,'2026-01-01',w,{'2026-01-01':locked},()=>0.5);assert.equal(plan.length,7);assert.equal(plan[0],locked);assert.equal(new Set(plan.map(x=>x.family)).size,7)});
test('future data never used',()=>assert.equal(recommend(history,'2024-01-01',calibrate(history).weights),null));
