import test from 'node:test';
import assert from 'node:assert/strict';
import {missions,allActivities} from '../public/curriculum.js';
import {projects} from '../public/projects.js';
import {spawnSync} from 'node:child_process';
test('20 missions, 100 unique activity URLs, 30 unique projects',()=>{
assert.equal(missions.length,20);assert.equal(allActivities.length,100);
assert.equal(new Set(allActivities.map(a=>a.url)).size,100);
assert.equal(projects.length,30);assert.equal(new Set(projects.map(p=>p.id)).size,30);
missions.forEach(m=>{assert.equal(m.activities.length,5);assert.ok(m.lesson);m.activities.forEach(a=>{assert.ok(a.expected&&a.task&&a.starter)})});
});
test('all 30 project starters execute in CPython',()=>{
for(const p of projects){const r=spawnSync('python3',['-c',p.starter],{input:p.input+'\n',encoding:'utf8',timeout:2000,cwd:'/tmp'});assert.equal(r.status,0,p.title+': '+r.stderr);}
});
test('activity starters execute except intentional debugging tasks',()=>{
for(const a of allActivities){const r=spawnSync('python3',['-c',a.starter],{input:a.input+'\n',encoding:'utf8',timeout:2000,cwd:'/tmp'});if(a.mission==='14'&&['01','03','04'].includes(a.id)){assert.notEqual(r.status,0,a.title);continue}assert.equal(r.status,0,a.title+': '+r.stderr)}
});
