import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {parseArgs} from 'node:util';
import {DURATION} from '../pilot/cvt/model.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const {values:v}=parseArgs({options:{voice:{type:'string'},srt:{type:'string'},out:{type:'string'},aspect:{type:'string',default:'16:9'},'full-hd':{type:'boolean'}}});
if(!v.voice||!v.srt||!v.out||!['16:9','9:16'].includes(v.aspect))throw Error('Cần --voice WAV --srt SRT --out MP4 --aspect 16:9 hoặc 9:16');
const run=(cmd,args)=>{const x=spawnSync(cmd,args,{stdio:'inherit'});if(x.status!==0)throw Error('Không chạy được '+cmd+': '+(x.error?.message??x.status));};
const engine=path.join(root,'vendor/explainer-video');
const renderer=path.join(engine,'core/render/render-video.mjs'), qa=path.join(engine,'core/render/readcheck.mjs');
if(!fs.existsSync(renderer)||!fs.existsSync(qa))throw Error('Thiếu upstream đã ghim; xem README để khởi tạo submodule.');
const out=path.resolve(v.out);
const outRoot=path.join(root,'out')+path.sep;
if(!out.startsWith(outRoot)||!out.endsWith('.mp4'))throw Error('Đầu ra phải là .mp4 trong out/ của repo');
const voice=path.resolve(v.voice),srt=path.resolve(v.srt);
run(process.env.EXPLAINER_PYTHON||'python3',[path.join(root,'tools/check_audio.py'),voice,srt]);
fs.mkdirSync(path.dirname(out),{recursive:true});
const tmp=fs.mkdtempSync(path.join(path.dirname(out),'.audio-'));
try{
 const wav=path.join(tmp,'mix.wav'), target=path.join(root,'pilot/cvt/index.html');
 run('ffmpeg',['-nostdin','-y','-i',voice,'-af','loudnorm=I=-14:TP=-1.5:LRA=11,apad','-t',String(DURATION),'-ar','48000','-ac','2','-c:a','pcm_s16le',wav]);
 const {runReadcheck}=await import(pathToFileURL(qa).href);
 const gate=await runReadcheck({target,aspects:['16:9','9:16'],samples:12});
 if(!gate.passed){console.error(JSON.stringify(gate,null,2));throw Error('Readcheck không đạt; chưa render');}
 const {renderExplainer}=await import(pathToFileURL(renderer).href);
 await renderExplainer({target,aspect:v.aspect,fps:30,duration:DURATION,scale:v['full-hd']?1:2/3,outMp4:out,audioPath:wav});
 fs.copyFileSync(srt,out.replace(/\.mp4$/i,'.srt'));
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
