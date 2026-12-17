/* Music persists across in-site hash navigation. Browser autoplay policies are respected. */
(() => {
'use strict';
const CHOICE='radea.bgm.choice', VOLUME='radea.bgm.volume';
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const set=(k,v)=>{try{localStorage.setItem(k,String(v))}catch{}};
const stored=get(VOLUME);let volume=stored!==null&&Number.isFinite(+stored)?Math.max(0,Math.min(100,+stored)):30;
const audio=new Audio('audio/garden-of-sleeping-gods.mp3');audio.loop=true;audio.preload='none';audio.volume=volume/100;
let playing=false, pending=false, initialized=false, status='', requestId=0;
const state=()=>playing?'BGM 정지':'BGM 재생';
function controls(icon,compact=false){return '<div class="bgm-controls'+(compact?' bgm-compact':'')+'"><button class="sound bgm-toggle" type="button" data-bgm-toggle aria-label="'+state()+'" title="'+state()+'" aria-pressed="'+playing+'">'+icon+'<span class="bgm-label">'+state()+'</span></button>'+(compact?'':'<label class="bgm-volume"><span>볼륨</span><input data-bgm-volume type="range" min="0" max="100" step="1" value="'+volume+'" aria-label="배경 음악 볼륨"><output data-bgm-value>'+volume+'%</output></label><span class="bgm-status" data-bgm-status aria-live="polite">'+status+'</span>')+'</div>'}
function sync(){document.querySelectorAll('[data-bgm-toggle]').forEach(b=>{b.setAttribute('aria-pressed',String(playing));b.setAttribute('aria-label',state());b.title=state();const label=b.querySelector('.bgm-label');if(label)label.textContent=state()});document.querySelectorAll('[data-bgm-volume]').forEach(x=>{if(+x.value!==volume)x.value=volume});document.querySelectorAll('[data-bgm-value]').forEach(x=>x.textContent=volume+'%');document.querySelectorAll('[data-bgm-status]').forEach(x=>x.textContent=status)}
function changeVolume(n){volume=Math.max(0,Math.min(100,Number(n)||0));audio.volume=volume/100;set(VOLUME,volume);sync()}
async function play(){if(playing&&!audio.paused)return true;if(pending)return false;const id=++requestId;pending=true;status='';sync();try{await audio.play();if(id!==requestId)return false;playing=!audio.paused;status='';if(playing)set(CHOICE,'on');return playing}catch(err){if(id!==requestId)return false;playing=false;status=err?.name==='NotAllowedError'?'재생 버튼을 눌러 음악을 시작해 주세요.':'음악을 불러오지 못했습니다. 다시 시도해 주세요.';return false}finally{if(id===requestId){pending=false;sync()}}}
function pause(){++requestId;pending=false;audio.pause();playing=false;status='';set(CHOICE,'off');sync()}
function toggle(){return playing||pending?pause():play()}
audio.addEventListener('playing',()=>{playing=true;status='';sync()});audio.addEventListener('pause',()=>{playing=false;sync()});audio.addEventListener('error',()=>{playing=false;status='음악을 불러오지 못했습니다.';sync()});
function prompt(){
 if(document.querySelector('.bgm-welcome[open]'))return;
 const d=document.createElement('dialog');d.className='bgm-welcome';d.setAttribute('aria-labelledby','bgm-welcome-title');
 d.innerHTML='<img class="bgm-seal" src="crests/A.svg" alt=""><h2 id="bgm-welcome-title">라데아 대륙</h2><p class="bgm-track">잠든 신들의 정원</p><p>배경 음악과 함께 이야기를 시작하시겠습니까?</p><label class="bgm-welcome-volume"><span>볼륨</span><input data-bgm-volume type="range" min="0" max="100" step="1" value="'+volume+'" aria-label="배경 음악 볼륨"><output data-bgm-value>'+volume+'%</output></label><p class="bgm-welcome-status" data-bgm-status aria-live="polite"></p><div class="bgm-welcome-actions"><button type="button" data-bgm-no autofocus>음악 없이 입장</button><button type="button" data-bgm-yes>음악과 함께 입장</button></div>';
 const decline=()=>{pause();d.close()};
 d.querySelector('[data-bgm-no]').onclick=decline;
 d.querySelector('[data-bgm-yes]').onclick=async e=>{const b=e.currentTarget;b.disabled=true;const ok=await play();if(ok&&d.open)d.close();else b.disabled=false};
 d.addEventListener('cancel',e=>{e.preventDefault();decline()});d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal();sync();
}
function init(){if(initialized)return;initialized=true;document.addEventListener('click',e=>{const b=e.target.closest('[data-bgm-toggle]');if(b)toggle()});document.addEventListener('input',e=>{if(e.target.matches('[data-bgm-volume]'))changeVolume(e.target.value)});sync();const choice=get(CHOICE);if(choice==='on'){play().then(ok=>{if(!ok&&get(CHOICE)!=='off')prompt()})}else if(choice!=='off'){prompt()}}
window.RadeaMusic={controls,init,toggle};
})();
