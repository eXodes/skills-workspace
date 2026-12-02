#!/usr/bin/env node
// Run: node downloads-cleaner.mjs  -> opens http://127.0.0.1:4783
import http from 'node:http';
import { readdir, stat, rename } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join, basename } from 'node:path';
import { exec } from 'node:child_process';

const DIR = join(homedir(), 'Downloads');
const TRASH = join(homedir(), '.Trash');
const DAYS = 90;
const PORT = 4783;

async function scan() {
  const cutoff = Date.now() - DAYS * 864e5;
  const out = [];
  for (const name of await readdir(DIR)) {
    if (name.startsWith('.')) continue;
    const s = await stat(join(DIR, name)).catch(() => null);
    if (s && s.mtimeMs < cutoff) out.push({ name, size: s.size, dir: s.isDirectory(), mtime: s.mtimeMs });
  }
  return out.sort((a, b) => a.mtime - b.mtime);
}

// Moves to Trash (recoverable), never rm. basename() blocks path traversal.
async function trash(names) {
  const ok = [], failed = [];
  for (const n of names) {
    const name = basename(n);
    try {
      await rename(join(DIR, name), join(TRASH, `${Date.now()}-${name}`));
      ok.push(name);
    } catch (e) { failed.push(`${name}: ${e.code}`); }
  }
  return { ok, failed };
}

const page = `<!doctype html><meta charset=utf-8><title>Downloads Cleaner</title>
<style>
body{font:15px system-ui;max-width:760px;margin:2rem auto;padding:0 1rem}
li{list-style:none;display:flex;gap:.6rem;padding:.35rem 0;border-bottom:1px solid #8884}
ul{padding:0}.m{margin-left:auto;color:#888;white-space:nowrap}
button{font:inherit;padding:.4rem 1rem}
</style>
<h1>Downloads older than ${DAYS} days</h1>
<p id=s>Scanning...</p>
<label><input type=checkbox id=all checked> Select all</label>
<ul id=l></ul>
<button id=b>Move selected to Trash</button>
<script>
const fmt=n=>n>1e9?(n/1e9).toFixed(1)+' GB':n>1e6?(n/1e6).toFixed(1)+' MB':(n/1e3).toFixed(0)+' KB';
const $=id=>document.getElementById(id);
async function load(){
  const f=await (await fetch('/api/files')).json();
  $('s').textContent=f.length+' items, '+fmt(f.reduce((a,x)=>a+x.size,0))+' (folder sizes not counted)';
  $('l').replaceChildren(...f.map(x=>{
    const li=document.createElement('li');
    const cb=Object.assign(document.createElement('input'),{type:'checkbox',checked:true,value:x.name});
    const n=document.createElement('span');n.textContent=(x.dir?'[dir] ':'')+x.name;
    const m=document.createElement('span');m.className='m';
    m.textContent=new Date(x.mtime).toLocaleDateString()+' · '+fmt(x.size);
    li.append(cb,n,m);return li;}));
  $('all').checked=true;
}
$('all').onchange=e=>document.querySelectorAll('#l input').forEach(c=>c.checked=e.target.checked);
$('b').onclick=async()=>{
  const names=[...document.querySelectorAll('#l input:checked')].map(c=>c.value);
  if(!names.length||!confirm('Move '+names.length+' items to Trash?'))return;
  const r=await (await fetch('/api/trash',{method:'POST',body:JSON.stringify(names)})).json();
  if(r.failed.length)alert('Failed:\\n'+r.failed.join('\\n'));
  load();
};
load();
</script>`;

http.createServer(async (req, res) => {
  // Reject cross-site requests (DNS rebinding / drive-by POSTs).
  if (req.headers.host !== `127.0.0.1:${PORT}`) return res.writeHead(403).end();
  if (req.url === '/') return res.writeHead(200, { 'content-type': 'text/html' }).end(page);
  if (req.url === '/api/files') return res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(await scan()));
  if (req.url === '/api/trash' && req.method === 'POST') {
    let body = ''; for await (const c of req) body += c;
    return res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(await trash(JSON.parse(body))));
  }
  res.writeHead(404).end();
}).listen(PORT, '127.0.0.1', () => {
  console.log(`http://127.0.0.1:${PORT}`);
  exec(`open http://127.0.0.1:${PORT}`);
});
