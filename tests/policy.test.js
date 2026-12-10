const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const ctx = vm.createContext({Class: {create: () => function () { this.initialize(); }}});
vm.runInContext(fs.readFileSync(path.join(root,'scripts/script-includes/HelpdeskPolicy.js'),'utf8'), ctx);
const policy = new ctx.HelpdeskPolicy();
let count = 0;
function test(name, run) { run(); count++; console.log('PASS '+name); }
for(let i=1;i<=3;i++) for(let u=1;u<=3;u++) test(`priority ${i}/${u}`,()=>assert.equal(policy.priority(i,u),String(i+u-1)));
test('invalid priority inputs',()=>{ for(const a of ['',0,4,'bad',null]) assert.throws(()=>policy.priority(a,1)); });
test('valid lifecycle',()=>{ for(const [a,b] of [['new','in_progress'],['in_progress','on_hold'],['on_hold','in_progress'],['in_progress','resolved'],['resolved','closed'],['resolved','in_progress']]) assert.equal(policy.canTransition(a,b),true); });
test('invalid lifecycle',()=>{ for(const [a,b] of [['new','closed'],['closed','new'],['cancelled','in_progress'],['new','resolved'],['bogus','closed']]) assert.equal(policy.canTransition(a,b),false); });
const rule=fs.readFileSync(path.join(root,'scripts/business-rules/validate-ticket.js'),'utf8');
function validate(fields={}, op='insert', prev='new') {
 const values={u_summary:'VPN problem',u_requested_for:'synthetic_user',u_status:'new',u_type:'incident',u_impact:'1',u_urgency:'2',...fields};
 let aborted=false;const errors=[];
 ctx.current={getValue:k=>values[k],setValue:(k,v)=>values[k]=v,operation:()=>op,setAbortAction:v=>aborted=v};
 ctx.previous={getValue:()=>prev};ctx.gs={addErrorMessage:m=>errors.push(m)};
 vm.runInContext(rule,ctx);return {values,aborted,errors};
}
test('insert calculates priority',()=>{const r=validate();assert.equal(r.aborted,false);assert.equal(r.values.u_priority,'2');});
test('blank summary rejected',()=>assert.equal(validate({u_summary:' '}).aborted,true));
test('missing requester rejected',()=>assert.equal(validate({u_requested_for:''}).aborted,true));
test('invalid type rejected',()=>assert.equal(validate({u_type:'other'}).aborted,true));
test('insert must start new',()=>assert.equal(validate({u_status:'closed'}).aborted,true));
test('invalid state jump rejected',()=>assert.equal(validate({u_status:'closed',u_resolution:'done'},'update','new').aborted,true));
test('resolution required',()=>assert.equal(validate({u_status:'resolved'},'update','in_progress').aborted,true));
test('valid resolution accepted',()=>assert.equal(validate({u_status:'resolved',u_resolution:'VPN restored'},'update','in_progress').aborted,false));
test('invalid impact rejected',()=>assert.equal(validate({u_impact:'5'}).aborted,true));
console.log(`${count} tests passed (mocked platform APIs; not a live ServiceNow test).`);
