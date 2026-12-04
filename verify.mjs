// Standalone validation of PNG structure, layout counts and copied output bytes.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {crc32, inflateSync} from 'node:zlib';
import {stories, briefs} from './news.mjs';

const [master, miniature, report, ...copies]=process.argv.slice(2);
assert(master&&miniature&&report&&copies.length===2,
 'Usage: node verify.mjs <entry.png> <preview-300.png> <layout-check.json> <copy-1> <copy-2>');
function inspect(file,side){
 const b=readFileSync(file);
 assert(b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])));
 assert(b.length<=1048576);
 let i=8,header,finished=false;
 const data=[];
 while(i+12<=b.length){
  const len=b.readUInt32BE(i), type=b.toString('ascii',i+4,i+8), end=i+8+len;
  assert(end+4<=b.length);
  assert.equal(crc32(b.subarray(i+4,end)),b.readUInt32BE(end),`CRC: ${type}`);
  const chunk=b.subarray(i+8,end);
  if(type==='IHDR'){
   assert(i===8&&len===13);
   header=chunk;
  }
  if(type==='IDAT')data.push(chunk);
  i=end+4;
  if(type==='IEND'){
   assert(len===0&&i===b.length);
   finished=true; break;
  }
 }
 assert(finished&&header&&data.length);
 const w=header.readUInt32BE(0),h=header.readUInt32BE(4),n=header[9]===2?3:header[9]===6?4:0;
 assert(w===side&&h===side&&n&&header[8]===8&&header[10]===0&&header[11]===0&&header[12]===0);
 const scan=inflateSync(Buffer.concat(data));
 const stride=w*n+1;
 assert.equal(scan.length,h*stride);
 for(let y=0;y<h;y++)assert(scan[y*stride]<=4,`Row filter at ${y}`);
 return {dimensions:`${w}×${h}`, bytes:b.length, sha256:createHash('sha256').update(b).digest('hex')};
}
const page=inspect(master,1024), sample=inspect(miniature,300);
for(const copy of copies){assert.equal(inspect(copy,1024).sha256,page.sha256);}
const d=JSON.parse(readFileSync(report,'utf8'));
assert.equal(d.stories,13); assert.equal(d.illustrations,13);
assert.equal(d.briefs,briefs.filter(b=>b.print).length); assert(d.briefs>=8);
assert.deepEqual(d.links,stories.map(({n})=>['marker-'+n,'#story-'+n,true]));
assert.deepEqual(d.overflow,[]); assert.deepEqual(d.offPage,[]);
assert(d.fonts['edition-date'].every(f=>f.familyName==='Arial Narrow'));
assert(d.fonts.world.every(f=>f.familyName==='Georgia'));
assert(d.fonts['deck-07-0'].every(f=>f.familyName==='Arial'));
for(const {n} of stories){
 for(const type of ['headline','deck']) for(const j of [0,1]){
  const box=d.measured.find(([id])=>id===`${type}-${n}-${j}`);
  assert(box&&box[3]>0&&box[4]>0);
 }
}
console.log(JSON.stringify({page,sample,identicalRuns:copies.length,leads:3,supporting:10,illustrations:d.illustrations,mapLinks:d.links.length,briefs:d.briefs,textOverflow:d.overflow.length,offPage:d.offPage.length},null,2));
