const test=require('node:test'),assert=require('node:assert/strict');
const {simulate}=require('./model');
test('all requests accounted for across policies and loads',()=>{
 for(const policy of ['round-robin','least-connections','least-work'])for(const load of [1,6,12]){
 const r=simulate({policy,load});assert.equal(r.created,r.dropped+r.completed+r.remaining);assert.ok(r.samples.every(s=>s.depth.every(d=>d<=30)));
 }
});
test('failed server does no work while offline',()=>{
 const r=simulate({failure:true});assert.equal(r.samples[44].done[0],r.samples[94].done[0]);
});
test('light load completes without drops',()=>{const r=simulate({load:1,failure:false,policy:'least-work'});assert.equal(r.dropped,0);assert.equal(r.remaining,0);});
