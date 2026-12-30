'use strict';
const base='https://kwbegsybeyyxfmavjswv.supabase.co/storage/v1/object/public/fortitude-open-radio/';
const albums={goldberg:'Goldberg Variations',wtc:'The Well-Tempered Clavier · Book I',rag:'Ragtime'};
const find=s=>document.querySelector(s);
const audio=find('audio'),seek=find('[type=range]'),statusLine=find('#status');
let library=[],queue=[],active,shuffle=false;
const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
function safe(row){
  return row && Object.hasOwn(albums,row.album) && typeof row.title==='string'
    && typeof row.performer==='string' && typeof row.composer==='string'
    && row.license==='CC0-1.0' && Number.isSafeInteger(row.seconds) && row.seconds>0
    && typeof row.source==='string' && row.source.startsWith('https://commons.wikimedia.org/wiki/File:')
    && /^[a-f0-9]{64}$/.test(row.sha256)
    && row.url===base+(row.album==='rag'?'joplin':'bach')+'/'+row.sha256+'.mp3';
}
function highlight(){
 for(const b of find('#tracks').children)b.setAttribute('aria-current',String(b.dataset.id===active?.sha256));
}
function select(row,play=true){
 if(!row)return;
 audio.pause();
 active=row;
 audio.src=row.url;
 find('#title').textContent=row.title;
 find('#album').textContent=albums[row.album].toUpperCase();
 find('#artist').textContent=row.composer+' · '+row.performer;
 find('#source').href=row.source;
 find('#source').hidden=false;
 find('#duration').textContent=clock(row.seconds);
 find('#time').textContent='0:00';
 seek.value=0;
 statusLine.textContent=play?'Loading…':'Ready to play';
 highlight();
 if(play)start();
}
async function start(){
 const song=active;
 if(!song)return;
 try{await audio.play()}catch(e){
  if(song===active && e.name!=='AbortError')statusLine.textContent=e.name==='NotAllowedError'?'Press Play to continue.':'Audio unavailable. Retry or select another track.';
 }
}
function advance(delta){
 if(!queue.length)return;
 const i=queue.indexOf(active);
 let n=i<0?0:(i+delta+queue.length)%queue.length;
 if(shuffle && delta===1 && queue.length>1 && i>=0)n=(i+1+Math.floor(Math.random()*(queue.length-1)))%queue.length;
 select(queue[n]);
}
function browse(){
 const album=find('select').value;
 const phrase=find('[type=search]').value.toLowerCase().trim();
 queue=library.filter(t=>(album==='all'||t.album===album)&&[t.composer,t.performer,t.title,albums[t.album]].join(' ').toLowerCase().includes(phrase));
 const seconds=queue.reduce((s,t)=>s+t.seconds,0);
 find('#size').textContent=queue.length+' tracks · '+Math.floor(seconds/3600)+'h '+Math.floor(seconds%3600/60)+'m';
 const list=find('#tracks');list.replaceChildren();
 queue.forEach((t,i)=>{
  const b=document.createElement('button');
  b.dataset.id=t.sha256;
  const title=document.createElement('strong'),by=document.createElement('em'),num=document.createElement('span'),time=document.createElement('span');
  num.textContent=i+1;
  title.textContent=t.title;
  by.textContent=t.composer+' · '+t.performer;
  title.append(by);
  time.textContent=clock(t.seconds);
  b.append(num,title,time);b.onclick=()=>select(t);
  list.append(b);
 });
 if(!queue.length)list.textContent='No matches. Clear the search or choose another collection.';
 highlight();
}
find('#play').onclick=()=>audio.paused?start():audio.pause();
find('#next').onclick=()=>advance(1);
find('#previous').onclick=()=>advance(-1);
find('#shuffle').onclick=()=>{shuffle=!shuffle;find('#shuffle').setAttribute('aria-pressed',String(shuffle))};
find('select').onchange=()=>{browse();if(queue.length)select(queue[0],!audio.paused)};
find('[type=search]').oninput=browse;
seek.oninput=()=>{if(Number.isFinite(audio.duration))audio.currentTime=seek.valueAsNumber/1000*audio.duration};
audio.ontimeupdate=()=>{
 find('#time').textContent=clock(audio.currentTime);
 if(audio.duration)seek.value=audio.currentTime/audio.duration*1000;
};
audio.onplaying=()=>{
 document.body.classList.add('playing');
 find('#play').textContent='Pause';
 statusLine.textContent='Now playing · Fortitude Radio';
};
audio.onpause=()=>{
 document.body.classList.remove('playing');
 find('#play').textContent='Play';
 statusLine.textContent='Paused';
};
audio.onended=()=>advance(1);
audio.onerror=()=>{statusLine.textContent='Recording unavailable. Try another track.'};
async function loadLibrary(){
 try{
  const r=await fetch(base+'catalog/library-v1.json',{credentials:'omit',cache:'no-cache',redirect:'error'});
  if(!r.ok)throw Error();
  const rows=await r.json();
  const seen=new Set();
  library=rows.filter(t=>safe(t)&&!seen.has(t.sha256)&&seen.add(t.sha256));
  if(!library.length)throw Error();
  for(const [k,label] of Object.entries(albums)){
   if(library.some(t=>t.album===k))find('select').add(new Option(label,k));
  }
  browse();select(library[0],false);find('#play').disabled=false;
 }catch{
  statusLine.textContent='The library could not load. ';
  const retry=document.createElement('button');retry.textContent='Retry';
  retry.onclick=()=>{retry.remove();loadLibrary()};statusLine.append(retry);
 }
}
loadLibrary();
