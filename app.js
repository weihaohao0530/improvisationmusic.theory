const NOTES=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const SCALES={
  major:{steps:[0,2,4,5,7,9,11],intervals:'1-2-3-4-5-6-7',desc:'大调音阶 (Ionian)，最基础的调性音阶'},
  naturalMinor:{steps:[0,2,3,5,7,8,10],intervals:'1-2-♭3-4-5-♭6-♭7',desc:'自然小调 (Aeolian)，小调色彩的根源'},
  harmonicMinor:{steps:[0,2,3,5,7,8,11],intervals:'1-2-♭3-4-5-♭6-7',desc:'和声小调，♭6 与大七度制造独特的张力和异域感'},
  melodicMinor:{steps:[0,2,3,5,7,9,11],intervals:'1-2-♭3-4-5-6-7',desc:'旋律小调（上行），爵士即兴的基石之一'},
  dorian:{steps:[0,2,3,5,7,9,10],intervals:'1-2-♭3-4-5-6-♭7',desc:'Dorian — 小调味道但带大六度，适合爵士和Funk'},
  phrygian:{steps:[0,1,3,5,7,8,10],intervals:'1-♭2-♭3-4-5-♭6-♭7',desc:'Phrygian — 降二度带来弗拉门戈/中东色彩'},
  lydian:{steps:[0,2,4,6,7,9,11],intervals:'1-2-3-♯4-5-6-7',desc:'Lydian — 升四度带来梦幻、漂浮的感觉'},
  mixolydian:{steps:[0,2,4,5,7,9,10],intervals:'1-2-3-4-5-6-♭7',desc:'Mixolydian — 属和弦的天然音阶，蓝调/摇滚核心'},
  locrian:{steps:[0,1,3,5,6,8,10],intervals:'1-♭2-♭3-4-♭5-♭6-♭7',desc:'Locrian — 减七和弦音阶，极不安定'},
  blues:{steps:[0,3,5,6,7,10],intervals:'1-♭3-4-♯4-5-♭7',desc:'Blues 音阶 — 加入 ♭5 蓝调音符，爵士/摇滚/灵魂的共通语言'},
  pentatonicMajor:{steps:[0,2,4,7,9],intervals:'1-2-3-5-6',desc:'五声大调 — 安全的旋律选择，几乎不出错'},
  pentatonicMinor:{steps:[0,3,5,7,10],intervals:'1-♭3-4-5-♭7',desc:'五声小调 — 蓝调即兴的基础'},
  bebopDominant:{steps:[0,2,4,5,7,9,10,11],intervals:'1-2-3-4-5-6-♭7-7',desc:'Bebop Dominant — 属和弦加入大七度经过音'},
  bebopMajor:{steps:[0,2,4,5,7,8,9,11],intervals:'1-2-3-4-5-♭6-6-7',desc:'Bebop Major — 大调加入 ♭6 经过音'},
  wholeTone:{steps:[0,2,4,6,8,10],intervals:'1-2-3-♯4-♯5-♯6',desc:'全音阶 — 六声音阶，用于属七升五和弦'},
  diminished:{steps:[0,2,3,5,6,8,9,11],intervals:'1-2-♭3-4-♯4-♯5-6-7',desc:'减音阶 (半-全) — 用于减七和弦及属七b9'},
  altered:{steps:[0,1,3,4,6,8,10],intervals:'1-♭2-♯2-3-♯4-♯5-♭7',desc:'Altered — 属七变化音阶，♭9/#9/#11/b13 一网打尽'}
};
const CHORDS={
  major:{steps:[0,4,7],suffix:'',name:'大三和弦'},minor:{steps:[0,3,7],suffix:'m',name:'小三和弦'},
  dim:{steps:[0,3,6],suffix:'dim',name:'减三和弦'},aug:{steps:[0,4,8],suffix:'aug',name:'增三和弦'},
  maj7:{steps:[0,4,7,11],suffix:'maj7',name:'大七和弦'},min7:{steps:[0,3,7,10],suffix:'m7',name:'小七和弦'},
  dom7:{steps:[0,4,7,10],suffix:'7',name:'属七和弦'},m7b5:{steps:[0,3,6,10],suffix:'m7b5',name:'半减七和弦'},
  dim7:{steps:[0,3,6,9],suffix:'dim7',name:'减七和弦'},minmaj7:{steps:[0,3,7,11],suffix:'mM7',name:'小大七和弦'},
  aug7:{steps:[0,4,8,10],suffix:'aug7',name:'增七和弦'},dom9:{steps:[0,4,7,10,14],suffix:'9',name:'属九和弦'},
  dom13:{steps:[0,4,7,10,14,21],suffix:'13',name:'属十三和弦'},maj9:{steps:[0,4,7,11,14],suffix:'maj9',name:'大九和弦'},
  maj7sharp11:{steps:[0,4,7,11,18],suffix:'maj7#11',name:'大七升十一和弦'},min9:{steps:[0,3,7,10,14],suffix:'m9',name:'小九和弦'},
  min11:{steps:[0,3,7,10,14,17],suffix:'m11',name:'小十一和弦'},alt:{steps:[0,4,7,10],suffix:'7alt',name:'变化属七和弦'},
  sus4:{steps:[0,5,7],suffix:'sus4',name:'挂四和弦'},dom7sus4:{steps:[0,5,7,10],suffix:'7sus4',name:'属七挂四和弦'}
};
const INTERVALS=[{steps:1,name:'小二度(m2)',short:'m2'},{steps:2,name:'大二度(M2)',short:'M2'},{steps:3,name:'小三度(m3)',short:'m3'},{steps:4,name:'大三度(M3)',short:'M3'},{steps:5,name:'纯四度(P4)',short:'P4'},{steps:6,name:'三全音(TT)',short:'TT'},{steps:7,name:'纯五度(P5)',short:'P5'},{steps:8,name:'小六度(m6)',short:'m6'},{steps:9,name:'大六度(M6)',short:'M6'},{steps:10,name:'小七度(m7)',short:'m7'},{steps:11,name:'大七度(M7)',short:'M7'},{steps:12,name:'纯八度(P8)',short:'P8'}];
const FIFTHS_MAJOR=['C','G','D','A','E','B','F#','C#','F','Bb','Eb','Ab','Db','Gb','Cb'];
const FIFTHS_MINOR=['a','e','b','f#','c#','g#','d#','a#'];
const KEY_ACCIDENTALS={C:0,G:1,D:2,A:3,E:4,B:5,'F#':6,'C#':7};
const RELATIVE_MINOR={C:'a',G:'e',D:'b',A:'f#',E:'c#',B:'g#','F#':'d#','C#':'a#'};
const RELATIVE_MAJOR={a:'C',e:'G',b:'D','f#':'A','c#':'E','g#':'B','d#':'F#','a#':'C#'};
const CHORD_SCALES={major:'大调 (Ionian)',minor:'Dorian / 自然小调',dim:'Locrian',aug:'全音阶',maj7:'大调 (Ionian)',min7:'Dorian',dom7:'Mixolydian',m7b5:'Locrian',dim7:'减音阶',minmaj7:'和声小调 / 旋律小调',aug7:'全音阶',dom9:'Mixolydian',dom13:'Mixolydian',maj9:'大调 (Ionian)',maj7sharp11:'Lydian',min9:'Dorian',min11:'Dorian',alt:'Altered / 全音阶',sus4:'Mixolydian',dom7sus4:'Mixolydian'};
const PROGRESSIONS=[{name:'II-V-I (爵士经典)',chords:'Dm7 → G7 → Cmaj7'},{name:'I-VI-II-V (爵士标准)',chords:'Cmaj7 → Am7 → Dm7 → G7'},{name:'Blues (12小节)',chords:'C7 → F7 → C7 → G7 → F7 → C7'},{name:'I-IV-V (流行摇滚)',chords:'C → F → G'},{name:'vi-IV-I-V (流行常见)',chords:'Am → F → C → G'},{name:'I-V-vi-IV (万能和弦)',chords:'C → G → Am → F'},{name:'Coltrane Changes',chords:'Cmaj7 → Eb7 → Abmaj7 → Dm7 → G7'},{name:'Minor II-V-i',chords:'Dm7b5 → G7alt → Cm'}];
function nIdx(n){const i=NOTES.indexOf(n);return i<0?0:i}
function nName(i){return NOTES[((i%12)+12)%12]}
function freq(n,o){return 440*Math.pow(2,(nIdx(n)-9+(o-4)*12)/12)}
function freqOff(f,s){return f*Math.pow(2,s/12)}
let actx=null;
function aCtx(){if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();return actx}
function pNote(f,d=0.6,del=0){const c=aCtx();const t=c.currentTime+del;const o1=c.createOscillator(),g1=c.createGain();o1.type='sine';o1.frequency.value=f;g1.gain.setValueAtTime(0.18,t);g1.gain.exponentialRampToValueAtTime(0.001,t+d);o1.connect(g1);g1.connect(c.destination);o1.start(t);o1.stop(t+d);const o2=c.createOscillator(),g2=c.createGain();o2.type='triangle';o2.frequency.value=f;g2.gain.setValueAtTime(0.08,t);g2.gain.exponentialRampToValueAtTime(0.001,t+d*0.9);o2.connect(g2);g2.connect(c.destination);o2.start(t);o2.stop(t+d)}
function chord(fs,d=0.8){fs.forEach((f,i)=>pNote(f,d,i*0.08))}
function scale(fs){fs.forEach((f,i)=>pNote(f,0.4,i*0.18))}
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));document.querySelectorAll('.view').forEach(x=>x.classList.remove('active'));b.classList.add('active');const p=document.getElementById('view-'+b.dataset.page);if(p)p.classList.add('active');if(b.dataset.page==='fifths')drawCircle();if(b.dataset.page==='practice')renderLog()}));
const cv=document.getElementById('fifths-canvas'),cx=cv.getContext('2d');


const TIPS=[
  "在 II-V-I 用 Dorian-Mixolydian-Ionian",
  "Blues 音阶加 b5 作为经过音",
  "五声音阶几乎在任何调性都安全",
  "练耳先唱再选，记忆更深刻",
  "和声小调的 b6-7 是创造张力的关键",
  "每天15分钟练耳比一周2小时更有效",
  "Dorian = 自然小调 + 大六度",
  "用 Altered 在属七上制造紧张感",
  "Lydian 的 #4 最具现代感",
  "减音阶每三个半音重复一次"
];
function getLogs(){try{return JSON.parse(localStorage.getItem("imp_l"))||[]}catch{return[]}}
function renderHome(){
  const logs=getLogs();
  const tm=logs.reduce((s,x)=>s+(parseInt(x.d)||0),0),ts=logs.length;
  const n=new Date();n.setHours(0,0,0,0);let st=0;
  for(let i=0;i<365;i++){const d=new Date(n);d.setDate(d.getDate()-i);if(logs.some(x=>x.date===d.toISOString().slice(0,10)))st++;else if(i>0)break}
  const h=document.getElementById("hdrStreak");
  if(h)h.innerHTML="&#x1F525; "+st;
  const ec=parseInt(document.getElementById("ear-correct").textContent)||0;
  const ew=parseInt(document.getElementById("ear-wrong").textContent)||0;
  document.getElementById("view-home").innerHTML=
    "<div class=\"daily-tip\"><div class=\"tip-title\">&#x1F4A1; 今日提示</div>"+TIPS[new Date().getDate()%TIPS.length]+"</div>"+
    "<div class=\"dashboard-grid\">"+
    "<div class=\"dash-card\"><div class=\"value\">"+st+"</div><div class=\"lbl\">连续练习(天)</div><div class=\"progress-bar\"><div class=\"fill\" style=\"width:"+Math.min(100,st*10)+"%\"></div></div></div>"+
    "<div class=\"dash-card\"><div class=\"value\">"+ts+"</div><div class=\"lbl\">总练习次数</div></div>"+
    "<div class=\"dash-card\"><div class=\"value\">"+(Math.round(tm/6)/10)+"</div><div class=\"lbl\">总练习小时</div></div>"+
    "<div class=\"dash-card\"><div class=\"value\">"+(ec+ew>0?Math.round(ec/(ec+ew)*100):0)+"%</div><div class=\"lbl\">练耳正确率</div></div></div>"+
    "<div class=\"card\"><h3>&#x26A1; 快捷入口</h3><div class=\"quick-actions\">"+
    "<button onclick=\"App.nav(\'fifths\')\"><span>&#x2B21;</span>五度圈</button>"+
    "<button onclick=\"App.nav(\'scales\')\"><span>&#x2669;</span>调式音阶</button>"+
    "<button onclick=\"App.nav(\'chords\')\"><span>&#x1F3B9;</span>和弦理论</button>"+
    "<button onclick=\"App.nav(\'ear\')\"><span>&#x1F442;</span>练耳训练</button></div></div>";
}


// === Circle of Fifths (12 keys) ===
const MAJOR_KEYS = ["C","G","D","A","E","B","F#","C#","Ab","Eb","Bb","F"];
const MINOR_KEYS = ["a","e","b","f#","c#","g#","d#","bb","f","c","g","d"];
var selectedKey = "C";
const KEY_SIG = {C:0,G:1,D:2,A:3,E:4,B:5,"F#":6,"C#":7,Ab:-4,Eb:-3,Bb:-2,F:-1};

function drawCircle(){
  const cv = document.getElementById("fifths-canvas");
  if(!cv) return;
  // Check if view is visible
  const view = document.getElementById("view-fifths");
  if(!view || !view.classList.contains("active")) return;
  
  // Setup canvas dimensions - use CSS max-width to constrain
  const containerWidth = cv.parentElement ? cv.parentElement.clientWidth : 440;
  const size = Math.min(containerWidth, 480);
  if(size < 50) return;  // too small
  
  cv.width = size * 2;
  cv.height = size * 2;
  cv.style.width = size + "px";
  cv.style.height = size + "px";
  
  const cx = cv.getContext("2d");
  cx.scale(2, 2);
  const cx2 = size/2, cy2 = size/2;
  const outerR = size * 0.40;
  const innerR = size * 0.27;
  const midR = size * 0.34;
  const n = 12;
  
  cx.clearRect(0, 0, size, size);
  
  // Draw outer ring - all 12 major keys
  for(let i = 0; i < n; i++){
    const a = -Math.PI/2 + i * 2*Math.PI/n;
    const na = -Math.PI/2 + (i+1) * 2*Math.PI/n;
    
    // Sector
    cx.beginPath();
    cx.moveTo(cx2 + midR*Math.cos(a), cy2 + midR*Math.sin(a));
    cx.arc(cx2, cy2, outerR, a, na);
    cx.lineTo(cx2 + midR*Math.cos(na), cy2 + midR*Math.sin(na));
    cx.arc(cx2, cy2, midR, na, a, true);
    cx.closePath();
    
    const sel = MAJOR_KEYS[i] === selectedKey;
    cx.fillStyle = sel ? "rgba(240,160,48,0.25)" : "rgba(255,255,255,0.04)";
    cx.strokeStyle = sel ? "rgba(240,160,48,0.6)" : "rgba(255,255,255,0.08)";
    cx.lineWidth = 1.5;
    cx.fill();
    cx.stroke();
    
    // Key label
    const la = a + Math.PI/n;
    const lx = cx2 + (outerR - 13)*Math.cos(la);
    const ly = cy2 + (outerR - 13)*Math.sin(la);
    cx.fillStyle = sel ? "#f0a030" : "#e0e0f0";
    cx.font = "bold 12px sans-serif";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText(MAJOR_KEYS[i], lx, ly - 5);
    
    // Accidentals count
    const acc = KEY_SIG[MAJOR_KEYS[i]];
    cx.fillStyle = "rgba(255,255,255,0.3)";
    cx.font = "9px sans-serif";
    const accText = acc > 0 ? "#" + acc : acc < 0 ? "b" + Math.abs(acc) : "";
    if(accText) cx.fillText(accText, lx, ly + 8);
  }
  
  // Draw inner ring - all 12 minor keys
  for(let i = 0; i < n; i++){
    const a = -Math.PI/2 + i * 2*Math.PI/n;
    const na = -Math.PI/2 + (i+1) * 2*Math.PI/n;
    
    cx.beginPath();
    cx.moveTo(cx2 + 16*Math.cos(a), cy2 + 16*Math.sin(a));
    cx.arc(cx2, cy2, innerR, a, na);
    cx.lineTo(cx2 + 16*Math.cos(na), cy2 + 16*Math.sin(na));
    cx.arc(cx2, cy2, 16, na, a, true);
    cx.closePath();
    
    const sel = MINOR_KEYS[i] === selectedKey;
    cx.fillStyle = sel ? "rgba(80,144,208,0.3)" : "rgba(255,255,255,0.03)";
    cx.strokeStyle = sel ? "rgba(80,144,208,0.6)" : "rgba(255,255,255,0.06)";
    cx.lineWidth = 1;
    cx.fill();
    cx.stroke();
    
    const la = a + Math.PI/n;
    const lx = cx2 + (innerR - 11)*Math.cos(la);
    const ly = cy2 + (innerR - 11)*Math.sin(la);
    cx.fillStyle = sel ? "#5090d0" : "#9090b0";
    cx.font = "10px sans-serif";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    cx.fillText(MINOR_KEYS[i], lx, ly);
  }
  
  // Center
  cx.fillStyle = "rgba(255,255,255,0.07)";
  cx.beginPath();
  cx.arc(cx2, cy2, 15, 0, Math.PI*2);
  cx.fill();
  cx.fillStyle = "#808098";
  cx.font = "8px sans-serif";
  cx.textAlign = "center";
  cx.textBaseline = "middle";
  cx.fillText("Circle", cx2, cy2 - 4);
  cx.fillText("of Fifths", cx2, cy2 + 6);
  
  // Click handler
  cv.onclick = function(e){
    const r = cv.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * size;
    const y = (e.clientY - r.top) / r.height * size;
    const dist = Math.sqrt((x - cx2)**2 + (y - cy2)**2);
    
    if(dist > innerR && dist < outerR){
      // Major key
      const a = Math.atan2(y - cy2, x - cx2);
      let idx = Math.floor(((a + Math.PI/2 + Math.PI/n) % (2*Math.PI)) / (2*Math.PI/n));
      if(idx < 0) idx += n;
      selectedKey = MAJOR_KEYS[idx];
      drawCircle();
      updateFi();
    } else if(dist < innerR && dist > 16){
      // Minor key
      const a = Math.atan2(y - cy2, x - cx2);
      let idx = Math.floor(((a + Math.PI/2 + Math.PI/n) % (2*Math.PI)) / (2*Math.PI/n));
      if(idx < 0) idx += n;
      selectedKey = MINOR_KEYS[idx];
      drawCircle();
      updateFi();
    }
  };
}

function updateFi(){
  let ma = selectedKey, mi = selectedKey;
  if(MAJOR_KEYS.includes(selectedKey)){
    mi = MAJOR_KEYS.indexOf(selectedKey) >= 0 ? MINOR_KEYS[MAJOR_KEYS.indexOf(selectedKey)] : "a";
  } else {
    ma = MINOR_KEYS.indexOf(selectedKey) >= 0 ? MAJOR_KEYS[MINOR_KEYS.indexOf(selectedKey)] : "C";
  }
  document.getElementById("fi-key-label").textContent = ma + " 大调 / " + mi + " 小调";
  document.getElementById("fi-relative").textContent = "关系小调: " + mi;
  const ri = NOTES.indexOf(ma), notes = SCALES.major.steps.map(s => NOTES[(ri + s) % 12]);
  document.getElementById("fi-scale-notes").innerHTML = notes.map((t,i) => "<span" + (i===0 ? " class=\"root\"" : "") + ">" + t + "</span>").join("");
  const chords = [
    {r:0, ty:"maj7"},{r:2, ty:"m7"},{r:4, ty:"m7"},{r:5, ty:"maj7"},
    {r:7, ty:"7"},{r:9, ty:"m7"},{r:11, ty:"m7b5"}
  ];
  const dgs = ["I","II","III","IV","V","VI","VII"];
  document.getElementById("fi-chords").innerHTML = chords.map((c,i) => {
    const n = NOTES[(ri + c.r) % 12], sf = CHORDS[c.ty] ? CHORDS[c.ty].suffix : "", tc = c.ty==="maj7" ? "major" : c.ty==="7" ? "dom" : "minor";
    return "<span class=\"chord-badge tag " + tc + "\">" + dgs[i] + " " + n + sf + "</span>";
  }).join("");
  document.getElementById("fi-degree").textContent = "V7 (" + NOTES[(ri + 7) % 12] + "7) → Imaj7 (" + NOTES[ri] + "maj7) = 解决进行";
}
function rScale(){const r=document.getElementById('sc-root').value,t=document.getElementById('sc-type').value,sc=SCALES[t];if(!sc)return;const ri=nIdx(r),n=sc.steps.map(s=>nName(ri+s));const c=document.getElementById('sc-notes');c.innerHTML=n.map((t,i)=>{let cl='note';if(i===0)cl+=' root';return '<div class="'+cl+'">'+t+'</div>'}).join('');document.getElementById('sc-intervals').textContent='音程: '+sc.intervals;document.getElementById('sc-desc').textContent=sc.desc;const cm={major:'maj7, maj9, maj6',naturalMinor:'m7, m9, m11',harmonicMinor:'mM7, m6, dim7',melodicMinor:'m6, m9, mM7, susb9',dorian:'m7, m9, m11, m13',phrygian:'m7, susb9, m7b5',lydian:'maj7#11, maj9#11',mixolydian:'7, 9, 13, 7sus4',locrian:'m7b5, dim7',blues:'7, 7#9',pentatonicMajor:'maj7, maj9, 6, add9',pentatonicMinor:'m7, m9, m11',bebopDominant:'7, 9, 13',bebopMajor:'maj7, maj9',wholeTone:'7#5, 7b5',diminished:'dim7, 7b9',altered:'7alt, 7b9#9#11b13'};document.getElementById('sc-chords').textContent=cm[t]||'—';rPiano(n.map(x=>nIdx(x)))}
function rPiano(ai){const k=[];for(let o=3;o<=4;o++)for(let n=0;n<12;n++){const ib=[1,3,6,8,10].includes(n);k.push({idx:n+o*12,ni:n,ib,label:NOTES[n]})}const c=document.getElementById('sc-piano');c.innerHTML=k.map(k2=>{const act=ai.some(a=>a%12===k2.ni),cl='piano-key '+(k2.ib?'black':'white')+(act?' active':'');return '<div class="'+cl+'">'+(k2.label.length>1?'':k2.label)+'</div>'}).join('')}
function pScale(){const r=document.getElementById('sc-root').value,t=document.getElementById('sc-type').value,sc=SCALES[t];if(!sc)return;const ri=nIdx(r),fs=sc.steps.map(s=>freq(nName(ri+s),4));scale(fs)}
document.getElementById('sc-root').addEventListener('change',rScale);document.getElementById('sc-type').addEventListener('change',rScale);document.getElementById('sc-play-btn').addEventListener('click',pScale);
function rChord(){const r=document.getElementById('ch-root').value,t=document.getElementById('ch-type').value,ch=CHORDS[t];if(!ch)return;const ri=nIdx(r),n=ch.steps.map(s=>nName(ri+s));const c=document.getElementById('ch-notes');c.innerHTML=n.map((n2,i)=>{let cl='note';if(i===0)cl+=' root';return '<div class="'+cl+'">'+n2+'</div>'}).join('');document.getElementById('ch-intervals').textContent='构成音: '+n.join(' — ');document.getElementById('ch-notation').textContent='和弦标记: '+r+ch.suffix+' ('+ch.name+')';document.getElementById('ch-scales').textContent=CHORD_SCALES[t]||'大调 / Mixolydian';const pg=document.getElementById('ch-progressions');pg.innerHTML=PROGRESSIONS.map(p=>'<div style="margin:4px 0"><span style="color:var(--accent);font-weight:600">'+p.name+'</span> — '+p.chords+'</div>').join('')}
function pChord(){const r=document.getElementById('ch-root').value,t=document.getElementById('ch-type').value,ch=CHORDS[t];if(!ch)return;const ri=nIdx(r),fs=ch.steps.map(s=>freq(nName(ri+s),3));chord(fs)}
document.getElementById('ch-root').addEventListener('change',rChord);document.getElementById('ch-type').addEventListener('change',rChord);document.getElementById('ch-play-btn').addEventListener('click',pChord);
let ec=0,ew=0,es=0,ea='',em='interval',ep=false;
function gIntQ(){const rb=document.getElementById('ear-base').value,bn=rb==='random'?NOTES[Math.floor(Math.random()*12)]:rb,it=INTERVALS[Math.floor(Math.random()*INTERVALS.length)],bf=freq(bn,4),tf=freqOff(bf,it.steps);return{bf,tf,ans:it.short}}
function gChQ(){const ts=['maj7','min7','dom7','m7b5','dim7'],t=ts[Math.floor(Math.random()*ts.length)],rn=NOTES[Math.floor(Math.random()*12)],ch=CHORDS[t],ri=nIdx(rn),fs=ch.steps.map(s=>freq(nName(ri+s),3)),nm={maj7:'大七 (maj7)',min7:'小七 (m7)',dom7:'属七 (7)',m7b5:'半减七 (m7b5)',dim7:'减七 (dim7)'};return{fs,ans:t,nm:nm[t]}}
function gOpts(){em=document.getElementById('ear-mode').value;const c=document.getElementById('ear-options');if(em==='interval'){const all=INTERVALS.slice();all.sort(()=>Math.random()-0.5);const ch=all.slice(0,4);c.innerHTML=ch.map(x=>'<button class="ghost" data-a="'+x.short+'">'+x.name+'</button>').join('')}else{const nm={'maj7':'大七 (maj7)','min7':'小七 (m7)','dom7':'属七 (7)','m7b5':'半减七 (m7b5)','dim7':'减七 (dim7)'},ts=Object.keys(nm).sort(()=>Math.random()-0.5);c.innerHTML=ts.map(t=>'<button class="ghost" data-a="'+t+'">'+nm[t]+'</button>').join('')}c.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>chEar(b.dataset.a)))}
function pEar(){if(ep)return;ep=true;document.getElementById('ear-play-btn').disabled=true;document.getElementById('ear-feedback').textContent='';document.querySelectorAll('#ear-options button').forEach(b=>{b.classList.remove('correct','wrong');b.disabled=false});const mode=document.getElementById('ear-mode').value;setTimeout(()=>{if(mode==='interval'){const q=gIntQ();ea=q.ans;pNote(q.bf,0.5,0);setTimeout(()=>pNote(q.tf,0.5,0.6),600)}else{const q=gChQ();ea=q.ans;q.fs.forEach((f,i)=>pNote(f,0.8,i*0.08))}ep=false;document.getElementById('ear-play-btn').disabled=false},100)}
function chEar(a){const b=document.querySelectorAll('#ear-options button');b.forEach(x=>x.disabled=true);const ok=a===ea||(em==='interval'&&a.split('(')[0].trim()===ea);if(ok){ec++;es++;document.getElementById('ear-feedback').textContent='✓ 正确！';document.getElementById('ear-feedback').style.color='var(--green)'}else{ew++;es=0;document.getElementById('ear-feedback').textContent='✗ 答案是 '+ea;document.getElementById('ear-feedback').style.color='var(--red)'}b.forEach(x=>{const xa=x.dataset.a,xok=xa===ea||(em==='interval'&&xa.split('(')[0].trim()===ea);if(xok)x.classList.add('correct');else if(xa===a&&!xok)x.classList.add('wrong')});document.getElementById('ear-correct').textContent=ec;document.getElementById('ear-wrong').textContent=ew;document.getElementById('ear-streak').textContent=es;document.getElementById('ear-best').textContent=es}
document.getElementById('ear-play-btn').addEventListener('click',pEar);document.getElementById('ear-mode').addEventListener('change',gOpts);document.getElementById('ear-base').addEventListener('change',gOpts);document.getElementById('ear-reset-btn').addEventListener('click',()=>{ec=0;ew=0;es=0;document.getElementById('ear-correct').textContent='0';document.getElementById('ear-wrong').textContent='0';document.getElementById('ear-streak').textContent='0';document.getElementById('ear-best').textContent='0';document.getElementById('ear-feedback').textContent=''});
const SK='improv_practice_log';
function gL(){try{return JSON.parse(localStorage.getItem(SK))||[]}catch{return[]}}
function sL(l){localStorage.setItem(SK,JSON.stringify(l))}
function renderLog(){const l=gL();const tm=l.reduce((s,x)=>s+(parseInt(x.duration)||0),0),ts=l.length,tw=l.filter(x=>{const d=new Date(x.date),n=new Date(),w=new Date(n);w.setDate(w.getDate()-7);return d>=w}),wm=tw.reduce((s,x)=>s+(parseInt(x.duration)||0),0);document.getElementById('log-stats').innerHTML='<div class="stat-card"><div class="num">'+ts+'</div><div class="label">总练习次数</div></div><div class="stat-card"><div class="num">'+Math.round(tm/60*10)/10+'</div><div class="label">总小时数</div></div><div class="stat-card"><div class="num">'+wm+'</div><div class="label">本周(分钟)</div></div><div class="stat-card"><div class="num">'+(ts>0?Math.round(tm/ts):0)+'</div><div class="label">平均分钟/次</div></div>';const h=document.getElementById('log-history');if(l.length===0){h.innerHTML='<div style="color:var(--text2);padding:12px;font-size:13px">还没有练习记录，开始记录你的第一次练习吧！</div>'}else{h.innerHTML=[...l].reverse().slice(0,50).map(x=>{const tg=(x.focus||[]).map(t=>'<span class="tag">'+t+'</span>').join('');return '<div class="log-entry"><div><strong>'+x.duration+'分钟</strong>'+(tg?'<div class="tags">'+tg+'</div>':'')+(x.notes?'<div style="font-size:12px;color:var(--text2);margin-top:2px">'+x.notes+'</div>':'')+'</div><div class="meta">'+x.date+'</div></div>'}).join('')}document.getElementById('log-count').textContent='共 '+l.length+' 条记录'}
function saveLog(){const d=document.getElementById('log-date').value,du=parseInt(document.getElementById('log-duration').value)||30,n=document.getElementById('log-notes').value.trim(),f=[...document.querySelectorAll('.log-focus:checked')].map(c=>c.value);if(!d){alert('请选择日期');return}const l=gL();l.push({date:d,duration:du,focus:f,notes:n,id:Date.now()});sL(l);document.getElementById('log-date').value='';document.getElementById('log-duration').value=30;document.getElementById('log-notes').value='';document.querySelectorAll('.log-focus').forEach(c=>c.checked=false);renderLog()}
document.getElementById('log-save').addEventListener('click',saveLog);document.getElementById('log-date').valueAsDate=new Date();

// PWA nav handlers

const App = {
  nav(v){
    document.querySelectorAll("#bottom-nav button,.side-item").forEach(x=>x.classList.remove("active"));
    document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));
    const btn = document.querySelector("#bottom-nav [data-view=\""+v+"\"],.side-item[data-page=\""+v+"\"]");
    if(btn)btn.classList.add("active");
    const p=document.getElementById("view-"+v);
    if(p)p.classList.add("active");
    if(v==="home")renderHome();
    if(v==="fifths")drawCircle();
    if(v==="practice")renderLog();
  }
};
function setupPwaNav(){
  document.querySelectorAll("#bottom-nav button").forEach(b=>b.addEventListener("click",()=>{
    document.querySelectorAll("#bottom-nav button,.side-item").forEach(x=>x.classList.remove("active"));
    document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");const p=document.getElementById("view-"+b.dataset.view);
    if(p)p.classList.add("active");
    if(b.dataset.view==="home")renderHome();
    if(b.dataset.view==="fifths")drawCircle();
    if(b.dataset.view==="practice")renderLog();
  }));
  document.querySelectorAll(".side-item").forEach(b=>b.addEventListener("click",()=>{
    document.querySelectorAll(".side-item,#bottom-nav button").forEach(x=>x.classList.remove("active"));
    document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");const p=document.getElementById("view-"+b.dataset.page);
    if(p)p.classList.add("active");
    if(b.dataset.page==="home")renderHome();
    if(b.dataset.page==="fifths")drawCircle();
    if(b.dataset.page==="practice")renderLog();
  }));
}

setupPwaNav();renderHome();rScale();rChord();gOpts();renderLog();
let rt;window.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(document.getElementById('view-fifths').classList.contains('active'))drawCircle()},200)})
