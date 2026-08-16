const fabrics=[
 {name:"밀키 아이보리",color:"#FCF9EB",season:"spring",value:"high",chroma:"low"},{name:"크림 아이보리",color:"#F5E7C8",season:"spring",value:"high",chroma:"low"},{name:"라이트 애프리콧",color:"#F5C5A4",season:"spring",value:"high",chroma:"middle"},{name:"피치 코랄",color:"#EE806F",season:"spring",value:"high",chroma:"high"},{name:"선샤인 옐로",color:"#F4CF3F",season:"spring",value:"high",chroma:"high"},{name:"애플 그린",color:"#8CBD45",season:"spring",value:"middle",chroma:"high"},{name:"아쿠아 민트",color:"#4FC8AD",season:"spring",value:"middle",chroma:"high"},{name:"웜 살몬",color:"#D98C78",season:"spring",value:"middle",chroma:"middle"},{name:"허니 베이지",color:"#C9A379",season:"spring",value:"middle",chroma:"low"},{name:"토마토 레드",color:"#DC4438",season:"spring",value:"low",chroma:"high"},{name:"브라이트 네이비",color:"#294C75",season:"spring",value:"low",chroma:"middle"},{name:"골든 브라운",color:"#86613D",season:"spring",value:"low",chroma:"middle"},{name:"웜 카키",color:"#66683A",season:"spring",value:"low",chroma:"low"},
 {name:"소프트 화이트",color:"#F0EEF0",season:"summer",value:"high",chroma:"low"},{name:"베이비 핑크",color:"#EBC8D3",season:"summer",value:"high",chroma:"low"},{name:"라이트 라벤더",color:"#C9BFE1",season:"summer",value:"high",chroma:"middle"},{name:"파우더 블루",color:"#AFCEE0",season:"summer",value:"high",chroma:"middle"},{name:"쿨 민트",color:"#AAD6CC",season:"summer",value:"high",chroma:"low"},{name:"아쿠아 스카이",color:"#79D7E5",season:"summer",value:"high",chroma:"high"},{name:"로즈 핑크",color:"#C77E96",season:"summer",value:"middle",chroma:"middle"},{name:"더스티 로즈",color:"#B3878C",season:"summer",value:"middle",chroma:"low"},{name:"페리윙클",color:"#818FC2",season:"summer",value:"middle",chroma:"middle"},{name:"라즈베리",color:"#A84269",season:"summer",value:"middle",chroma:"high"},{name:"블루 그레이",color:"#7C8998",season:"summer",value:"middle",chroma:"low"},{name:"소프트 네이비",color:"#48566E",season:"summer",value:"low",chroma:"middle"},{name:"소프트 플럼",color:"#624959",season:"summer",value:"low",chroma:"low"},{name:"딥 베리",color:"#6F204D",season:"summer",value:"low",chroma:"high"},
 {name:"오트밀",color:"#D9C8AA",season:"autumn",value:"high",chroma:"low"},{name:"살몬 베이지",color:"#DBAA8E",season:"autumn",value:"high",chroma:"middle"},{name:"골든 라임",color:"#D5CF45",season:"autumn",value:"high",chroma:"high"},{name:"머스터드",color:"#C39632",season:"autumn",value:"middle",chroma:"middle"},{name:"번트 오렌지",color:"#C66131",season:"autumn",value:"middle",chroma:"high"},{name:"카멜",color:"#B0804E",season:"autumn",value:"middle",chroma:"low"},{name:"테라코타",color:"#AE5B45",season:"autumn",value:"middle",chroma:"middle"},{name:"딥 올리브",color:"#71733D",season:"autumn",value:"middle",chroma:"low"},{name:"모스 그린",color:"#555B38",season:"autumn",value:"low",chroma:"low"},{name:"브릭 레드",color:"#884338",season:"autumn",value:"low",chroma:"middle"},{name:"딥 틸",color:"#285D59",season:"autumn",value:"low",chroma:"middle"},{name:"포레스트 그린",color:"#13583D",season:"autumn",value:"low",chroma:"high"},{name:"웜 버건디",color:"#65343A",season:"autumn",value:"low",chroma:"middle"},{name:"다크 초콜릿",color:"#49352F",season:"autumn",value:"low",chroma:"low"},{name:"고동색",color:"#2B1D18",season:"autumn",value:"low",chroma:"low"},
 {name:"퓨어 화이트",color:"#F7F7F5",season:"winter",value:"high",chroma:"low"},{name:"아이스 핑크",color:"#F0D8E3",season:"winter",value:"high",chroma:"low"},{name:"아이스 블루",color:"#D2E4F2",season:"winter",value:"high",chroma:"middle"},{name:"일렉트릭 라임",color:"#D9F238",season:"winter",value:"high",chroma:"high"},{name:"쿨 토프",color:"#9A8F96",season:"winter",value:"middle",chroma:"low"},{name:"핫 핑크",color:"#E23283",season:"winter",value:"middle",chroma:"high"},{name:"트루 레드",color:"#D72634",season:"winter",value:"middle",chroma:"high"},{name:"로열 블루",color:"#2751AB",season:"winter",value:"middle",chroma:"high"},{name:"에메랄드",color:"#087F70",season:"winter",value:"middle",chroma:"high"},{name:"클리어 에메랄드",color:"#00B8A5",season:"winter",value:"middle",chroma:"high"},{name:"쿨 바이올렛",color:"#6542A5",season:"winter",value:"middle",chroma:"middle"},{name:"코발트",color:"#183D8C",season:"winter",value:"low",chroma:"high"},{name:"플럼",color:"#6D2E66",season:"winter",value:"low",chroma:"middle"},{name:"딥 플럼",color:"#3B173A",season:"winter",value:"low",chroma:"middle"},{name:"와인",color:"#712642",season:"winter",value:"low",chroma:"middle"},{name:"차콜",color:"#42464D",season:"winter",value:"low",chroma:"low"},{name:"블랙",color:"#171719",season:"winter",value:"low",chroma:"low"},
 {name:"허니 레몬",color:"#F5D86B",season:"spring",value:"high",chroma:"middle"},{name:"파파야 오렌지",color:"#F28A43",season:"spring",value:"middle",chroma:"high"},{name:"코코아 브라운",color:"#74513F",season:"spring",value:"low",chroma:"low"},
 {name:"오키드 핑크",color:"#D594C1",season:"summer",value:"middle",chroma:"middle"},{name:"미스트 그레이",color:"#C4C6CC",season:"summer",value:"high",chroma:"low"},{name:"데님 블루",color:"#526F8D",season:"summer",value:"low",chroma:"middle"},
 {name:"파프리카",color:"#B84A2F",season:"autumn",value:"middle",chroma:"high"},{name:"앤티크 골드",color:"#A7833F",season:"autumn",value:"middle",chroma:"middle"},{name:"페트롤 블루",color:"#31555A",season:"autumn",value:"low",chroma:"low"},
 {name:"레몬 옐로",color:"#F2EC43",season:"winter",value:"high",chroma:"high"},{name:"블루 핑크",color:"#D94D93",season:"winter",value:"middle",chroma:"high"},{name:"잉크 네이비",color:"#202A49",season:"winter",value:"low",chroma:"middle"},
 {name:"화이트",color:"#FAFAF8",season:"achromatic",value:"high",chroma:"low"},{name:"라이트 그레이",color:"#DCDDDC",season:"achromatic",value:"high",chroma:"low"},{name:"미디엄 라이트 그레이",color:"#B7B8B7",season:"achromatic",value:"middle",chroma:"low"},{name:"미디엄 다크 그레이",color:"#858686",season:"achromatic",value:"middle",chroma:"low"},{name:"다크 그레이",color:"#484A4C",season:"achromatic",value:"low",chroma:"low"},{name:"퓨어 블랙",color:"#121315",season:"achromatic",value:"low",chroma:"low"}
];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const els={video:$("#video"),canvas:$("#snapshot"),placeholder:$("#placeholder"),camera:$("#cameraButton"),freeze:$("#freezeButton"),stage:$("#cameraStage"),drape:$("#drape"),outer:$("#outerDrape"),reflection:$("#colorReflection"),tag:$("#fabricTag"),outerTag:$("#outerTag"),name:$("#activeName"),grid:$("#fabricGrid"),previous:$("#previousButton"),message:$("#dropMessage"),ghost:$("#dragGhost"),toast:$("#toast"),slotSwitch:$("#slotSwitch"),contrastDescription:$("#contrastDescription")};
const state={stream:null,frozen:false,mirror:true,season:"all",tone:"all",value:"all",chroma:"all",active:null,previous:null,contrast:"single",target:"inner",inner:null,outer:null};
const seasonText={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울",achromatic:"무채색"};
const valueText={high:"고명도",middle:"중명도",low:"저명도"};
const chromaText={high:"고채도",middle:"중채도",low:"저채도"};
const toneOf=f=>f.season==="spring"||f.season==="autumn"?"warm":f.season==="summer"||f.season==="winter"?"cool":"neutral";
const matches=(f,next=state)=>(next.season==="all"||f.season===next.season)&&(next.tone==="all"||toneOf(f)===next.tone)&&(next.value==="all"||f.value===next.value)&&(next.chroma==="all"||f.chroma===next.chroma);
const syncFilterButtons=()=>$$('#filters button').forEach(b=>b.classList.toggle('active',state[b.dataset.type]===b.dataset.value));
const findFabric=name=>fabrics.find(f=>f.name===name);

async function toggleCamera(){
 if(state.stream){stopCamera();return;}
 try{
  state.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:1280},height:{ideal:720}},audio:false});
  els.video.srcObject=state.stream; els.placeholder.hidden=true; els.camera.classList.add("active"); els.camera.innerHTML='<span class="camera-dot"></span> 카메라 끄기'; els.freeze.disabled=false;
 }catch(error){showToast(error.name==="NotAllowedError"?"카메라 권한을 허용해 주세요.":"카메라를 시작할 수 없어요.");}
}
function stopCamera(){
 state.stream?.getTracks().forEach(track=>track.stop()); state.stream=null; state.frozen=false; els.video.srcObject=null; els.canvas.hidden=true; els.video.hidden=false; els.placeholder.hidden=false; els.camera.classList.remove("active"); els.camera.innerHTML='<span class="camera-dot"></span> 카메라 켜기'; els.freeze.disabled=true; els.freeze.textContent="사진으로 잠시 고정";
}
function toggleFreeze(){
 if(!state.stream)return;
 if(!state.frozen){const c=els.canvas,v=els.video;c.width=v.videoWidth;c.height=v.videoHeight;c.getContext("2d").drawImage(v,0,0);c.hidden=false;v.hidden=true;state.frozen=true;els.freeze.textContent="실시간 화면으로 돌아가기";}
 else{els.canvas.hidden=true;els.video.hidden=false;state.frozen=false;els.freeze.textContent="사진으로 잠시 고정";}
}
function showToast(message){els.toast.textContent=message;els.toast.hidden=false;clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>els.toast.hidden=true,2600);}
function updateCardSelection(){
 $$('.fabric-card').forEach(card=>{const name=card.dataset.name;card.classList.toggle('active',state.contrast==='single'&&state.active?.name===name);card.classList.toggle('inner-selected',state.contrast!=='single'&&state.inner?.name===name);card.classList.toggle('outer-selected',state.contrast!=='single'&&state.outer?.name===name);});
}
function updateLookTitle(){
 if(state.contrast==='single')els.name.textContent=state.active?.name||'천을 끌어다 대보세요';
 else els.name.textContent=`이너 ${state.inner?.name||'미선택'} · 아우터 ${state.outer?.name||'미선택'}`;
}
function setInner(fabric){if(!fabric)return;state.inner=fabric;els.drape.hidden=false;els.drape.style.setProperty('--fabric',fabric.color);els.tag.textContent=`이너 · ${fabric.name}`;els.reflection.hidden=false;els.reflection.style.setProperty('--reflection-color',fabric.color);}
function setOuter(fabric){if(!fabric)return;state.outer=fabric;els.outer.hidden=false;els.outer.style.setProperty('--outer-fabric',fabric.color);els.outerTag.textContent=`아우터 · ${fabric.name}`;els.reflection.hidden=false;els.reflection.style.setProperty('--reflection-color',fabric.color);}
function applyFabric(fabric){
 if(!fabric)return;
 if(state.contrast!=='single'){
  state.target==='inner'?setInner(fabric):setOuter(fabric);
  if(state.target==='inner'&&!state.outer){state.target='outer';syncSlotButtons();}
  els.message.hidden=true;updateLookTitle();updateCardSelection();return;
 }
 if(state.active?.name!==fabric.name)state.previous=state.active;state.active=fabric;els.drape.hidden=false;els.outer.hidden=true;els.reflection.hidden=false;els.message.hidden=true;els.drape.style.setProperty("--fabric",fabric.color);els.reflection.style.setProperty("--reflection-color",fabric.color);els.tag.textContent=fabric.name;els.previous.disabled=!state.previous;updateLookTitle();updateCardSelection();
}
function syncSlotButtons(){$$('#slotSwitch button').forEach(b=>b.classList.toggle('active',b.dataset.slot===state.target));}
function presetFabric(value){
 const preferred=fabrics.filter(f=>f.chroma==='low'&&f.value===value&&(state.season==='all'||f.season===state.season)&&(state.tone==='all'||toneOf(f)===state.tone));
 return preferred[0]||fabrics.find(f=>f.chroma==='low'&&f.value===value&&f.season!=='achromatic')||fabrics.find(f=>f.chroma==='low'&&f.value===value);
}
function setContrastMode(mode){
 state.contrast=mode;$$('#contrastMenu button').forEach(b=>b.classList.toggle('active',b.dataset.contrast===mode));
 if(mode==='single'){
  els.slotSwitch.hidden=true;els.outer.hidden=true;els.previous.disabled=!state.previous;
  if(state.active){els.drape.hidden=false;els.drape.style.setProperty('--fabric',state.active.color);els.tag.textContent=state.active.name;els.reflection.hidden=false;els.reflection.style.setProperty('--reflection-color',state.active.color);}else{els.drape.hidden=true;els.reflection.hidden=true;}
  els.contrastDescription.textContent='한 장의 천으로 얼굴 변화를 관찰해요.';
 }else{
  els.slotSwitch.hidden=false;els.previous.disabled=true;state.target='inner';syncSlotButtons();
  if(mode==='high-low'){state.inner=null;state.outer=null;setInner(presetFabric('high'));setOuter(presetFabric('low'));els.contrastDescription.textContent='고명도·저채도 이너와 저명도·저채도 아우터의 강한 명도 대비예요.';}
  if(mode==='low-high'){state.inner=null;state.outer=null;setInner(presetFabric('low'));setOuter(presetFabric('high'));els.contrastDescription.textContent='저명도·저채도 이너와 고명도·저채도 아우터를 반대로 배치했어요.';}
  if(mode==='custom'){if(!state.inner&&state.active)setInner(state.active);els.contrastDescription.textContent='위치를 고른 다음 원하는 천을 클릭하거나 끌어놓으세요.';}
 }
 els.message.hidden=state.contrast==='single'?Boolean(state.active):Boolean(state.inner||state.outer);updateLookTitle();render();
}
function render(){
 const items=fabrics.filter(f=>matches(f));
 $('#fabricCount').textContent=items.length;
 els.grid.innerHTML=items.map(f=>`<button class="fabric-card" draggable="true" data-name="${f.name}" style="--fabric:${f.color}"><span class="sample"></span><strong>${f.name}</strong><small>${seasonText[f.season]} · ${valueText[f.value]} · ${chromaText[f.chroma]}</small></button>`).join("");
 $$('.fabric-card').forEach(card=>{card.addEventListener('click',()=>applyFabric(findFabric(card.dataset.name)));card.addEventListener('dragstart',nativeStart);card.addEventListener('dragend',nativeEnd);card.addEventListener('pointerdown',e=>{if(e.pointerType!=="mouse")touchStart(e,findFabric(card.dataset.name));});});
 updateCardSelection();
}
function nativeStart(e){e.dataTransfer.effectAllowed="copy";e.dataTransfer.setData("text/plain",e.currentTarget.dataset.name);e.currentTarget.classList.add("dragging");requestAnimationFrame(()=>els.stage.classList.add("ready"));}
function nativeEnd(e){e.currentTarget.classList.remove("dragging");els.stage.classList.remove("ready","drag-over");}
els.stage.addEventListener('dragenter',e=>{e.preventDefault();els.stage.classList.add('drag-over');});
els.stage.addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';els.stage.classList.add('drag-over');});
els.stage.addEventListener('dragleave',e=>{if(!els.stage.contains(e.relatedTarget))els.stage.classList.remove('drag-over');});
els.stage.addEventListener('drop',e=>{e.preventDefault();applyFabric(findFabric(e.dataTransfer.getData('text/plain')));els.stage.classList.remove('ready','drag-over');});
let drag=null;
function touchStart(e,fabric){drag={fabric,x:e.clientX,y:e.clientY,moved:false};document.addEventListener('pointermove',touchMove,{passive:false});document.addEventListener('pointerup',touchEnd,{once:true});}
function touchMove(e){if(!drag)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7)drag.moved=true;if(!drag.moved)return;e.preventDefault();els.ghost.hidden=false;els.ghost.style.setProperty('--fabric',drag.fabric.color);els.ghost.style.left=e.clientX+'px';els.ghost.style.top=e.clientY+'px';const r=els.stage.getBoundingClientRect();els.stage.classList.toggle('drag-over',e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom);}
function touchEnd(e){document.removeEventListener('pointermove',touchMove);if(!drag)return;const r=els.stage.getBoundingClientRect();if(drag.moved&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)applyFabric(drag.fabric);els.ghost.hidden=true;els.stage.classList.remove('drag-over');drag=null;}

els.camera.addEventListener('click',toggleCamera);els.freeze.addEventListener('click',toggleFreeze);
$('#mirrorButton').addEventListener('click',e=>{state.mirror=!state.mirror;e.currentTarget.classList.toggle('on',state.mirror);e.currentTarget.setAttribute('aria-checked',state.mirror);els.stage.classList.toggle('mirror',state.mirror);});
$('#drapeHeight').addEventListener('input',e=>{const value=+e.target.value;$('#heightOutput').value=value+'%';for(const layer of [els.drape,els.outer]){layer.style.setProperty('--drape-height',(106-value)+'%');layer.style.bottom=(value-72)+'%';}});
$('#drapeWidth').addEventListener('input',e=>{const value=+e.target.value;$('#widthOutput').value=value+'%';for(const layer of [els.drape,els.outer])layer.style.setProperty('--drape-width',value+'%');});
$('#reflectionStrength').addEventListener('input',e=>{const value=+e.target.value;$('#reflectionOutput').value=value+'%';els.reflection.style.setProperty('--reflection-opacity',value/100);});
$('#clearButton').addEventListener('click',()=>{if(state.contrast==='single'){state.previous=state.active;state.active=null;els.previous.disabled=!state.previous;}else{state.inner=null;state.outer=null;}els.drape.hidden=true;els.outer.hidden=true;els.reflection.hidden=true;els.message.hidden=false;updateLookTitle();render();});
els.previous.addEventListener('click',()=>{if(state.contrast!=='single'||!state.previous)return;const target=state.previous;state.previous=state.active;applyFabric(target);});
$('#contrastMenu').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setContrastMode(b.dataset.contrast);});
els.slotSwitch.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;state.target=b.dataset.slot;syncSlotButtons();});
$('#filters').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const type=b.dataset.type,value=b.dataset.value,next={...state,[type]:value};
 if(type==='season'&&value==='achromatic'){next.tone='all';next.chroma='low';}
 if(type==='tone'&&value!=='all'&&next.season!=='all'&&toneOf({season:next.season})!==value)next.season='all';
 if(type==='chroma'&&value!=='low'&&next.season==='achromatic')next.season='all';
 if(!fabrics.some(f=>matches(f,next))){showToast('이 필터 조합에 해당하는 천이 없어요.');return;}
 Object.assign(state,{season:next.season,tone:next.tone,value:next.value,chroma:next.chroma});syncFilterButtons();render();
});
$$('.observe button').forEach(b=>b.addEventListener('click',()=>b.classList.toggle('active')));
window.addEventListener('beforeunload',()=>state.stream?.getTracks().forEach(track=>track.stop()));
render();
