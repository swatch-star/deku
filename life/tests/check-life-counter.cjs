const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(require('node:path').join(__dirname,'../app.js'),'utf8');
let now=Date.parse('2026-12-21T14:59:59Z');
class Clock extends Date{constructor(...args){super(...(args.length?args:[now]));}static now(){return now;}}
const el={textContent:''},handlers={},timer=[];
const ctx={Date:Clock,Intl,$:id=>id==='life-days'?el:null,document:{hidden:false,addEventListener:(n,f)=>handlers[n]=f},window:{addEventListener:(n,f)=>handlers[n]=f},setInterval:(f,n)=>{timer.push(f);assert.equal(n,1000);}};
const body=source.slice(source.indexOf('const today='),source.indexOf('const clean='));
const tail=source.slice(source.indexOf('// Refresh just the counter;'));
vm.runInNewContext(body+'\n'+tail,ctx);
assert.equal(timer.length,1);
timer[0]();assert.equal(el.textContent,'10,359');
now+=1000;timer[0]();assert.equal(el.textContent,'10,360');
now+=86400000;handlers.pageshow();assert.equal(el.textContent,'10,361');
now+=86400000;handlers.focus();assert.equal(el.textContent,'10,362');
now+=86400000;handlers.visibilitychange();assert.equal(el.textContent,'10,363');
console.log('Life counter: JST midnight, interval, resume, focus and visibility passed');
