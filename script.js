/* =========================
   EDIT ONLY CONFIG BELOW
   ========================= */
const CONFIG={
  recipientName:"Chatrine",
  senderName:"Rifky",
  secretCode:"111111",
  loadingText:"loading your surprise",
  giftText:"A little surprise for you",
  theme:{background:"#020617",backgroundSecondary:"#0F172A",primary:"#3B82F6",secondary:"#60A5FA",accent:"#38BDF8",text:"#FFFFFF",textSecondary:"#BFDBFE",star:"#FFFFFF",starGlow:"#60A5FA",border:"rgba(96,165,250,0.25)"},
  opening:{title:"FOR YOU, CHATRINE",subtitle:"A little surprise is waiting for you."},
  birthday:{title:"Happy Birthday, Chatrine!",subtitle:"The most special you ♥",introExtra:"A little moment made just for you."},
  letter:{paragraph1:"Selamat ulang tahun, Chatrine. Semoga di usia yang baru ini kamu selalu diberi banyak alasan untuk tersenyum, diberi hati yang tetap kuat saat menghadapi hari-hari yang tidak mudah, dan diberi keberanian untuk terus melangkah menuju semua hal yang kamu impikan. Semoga tahun ini membawa banyak cerita baik yang nantinya bisa kamu kenang dengan senyum.",paragraph2:"Kalau mengingat kembali momen-momen yang pernah kita lewati, ternyata banyak hal sederhana yang justru paling mudah diingat. Obrolan kecil, tawa yang muncul tanpa direncanakan, cerita-cerita random, atau bahkan hari biasa yang awalnya terasa tidak istimewa bisa menjadi kenangan yang hangat hanya karena pernah dibagikan bersama. Mungkin hal-hal kecil itu terlihat sederhana, tetapi justru dari situlah sebuah kenangan terasa berarti.",paragraph3:"Aku juga ingin berterima kasih untuk setiap momen yang pernah kamu hadirkan. Terima kasih untuk percakapan, perhatian kecil, candaan, dan hal-hal sederhana yang tanpa sadar membuat hari terasa lebih ringan. Ada kalanya satu pesan singkat atau satu cerita kecil sudah cukup untuk membuat suasana berubah menjadi lebih menyenangkan. Hal-hal seperti itu mungkin tidak selalu terlihat besar, tetapi tetap punya tempatnya sendiri dalam ingatan.",paragraph4:"Di hari ulang tahunmu ini, aku berharap kamu selalu dikelilingi orang-orang yang tulus menyayangimu, dipertemukan dengan banyak kesempatan baik, dan dimudahkan dalam setiap langkah yang kamu pilih. Semoga apa pun yang sedang kamu perjuangkan perlahan menemukan jalannya, semoga doa-doamu mendapatkan jawaban terbaik, dan semoga masa depanmu dipenuhi banyak kesempatan untuk tumbuh, belajar, dan menemukan lebih banyak hal yang membuatmu bahagia.",paragraph5:"Jangan lupa menikmati hal-hal kecil di sepanjang perjalanan itu. Langit yang sedang bagus, lagu yang tiba-tiba terasa pas, makanan favorit, percakapan yang membuat tertawa, atau satu hari sederhana yang berjalan dengan tenang juga layak disyukuri. Semoga kamu tetap menjadi dirimu sendiri, tetap punya banyak harapan, dan selalu percaya bahwa masih ada banyak cerita indah yang belum kamu temui. Sekali lagi, selamat ulang tahun. Semoga hari ini menjadi salah satu halaman kecil yang indah dari banyak halaman baik yang akan datang.",ps:"Semoga setiap langkah setelah hari ini membawa kamu semakin dekat dengan hal-hal baik yang selama ini kamu doakan."},
  signature:"Rifky ♥",
  photos:[{src:"assets/photos/photo1.jpg",label:"MEMORY 01",caption:"A little memory worth keeping"},{src:"assets/photos/photo2.jpg",label:"MEMORY 02",caption:"A beautiful day"},{src:"assets/photos/photo3.jpg",label:"MEMORY 03",caption:"This moment"}],
  songs:[{title:"Shape of my heart",artist:"Artist",src:"assets/music/Shape of my heart.mp3",cover:"assets/covers/cover1.jpg"},{title:"Angel baby",artist:"Artist",src:"assets/music/Angel.mp3",cover:"assets/covers/cover2.jpg"},{title:"My love",artist:"Artist",src:"assets/music/My love.mp3",cover:"assets/covers/cover3.jpg"}],
  specialMessages:["A little reminder: you deserve beautiful days, quiet happiness, and moments worth keeping.","Some memories stay special simply because of the person who was there.","I hope you always remember how much light you bring into ordinary moments."],
  reasons:["Thank you for making ordinary days feel a little lighter.","Thank you for every small moment that became a beautiful memory.","Thank you for being someone worth knowing and remembering.","I hope life gives you many more reasons to smile.","And simply, thank you for being you. ♥"],
  memories:[{label:"THE VERY BEGINNING",title:"First Time We Met",text:"The day everything changed."},{label:"A MAGICAL MOMENT",title:"Our First Conversation",text:"The first little memory that started it all."},{label:"A PRECIOUS MOMENT",title:"Laughter That Never Ended",text:"The little moments that made ordinary days feel special."}]
};

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const audio=$("#audio");
let pin="",photoIndex=0,trackIndex=0,reasonPool=[...CONFIG.reasons],experienceUnlocked=false,birthdayIntroPlayed=false,popupShown=false;

function applyConfig(){
  const map={background:"bg",backgroundSecondary:"bg2",primary:"primary",secondary:"secondary",accent:"accent",text:"text",textSecondary:"muted",star:"star",starGlow:"starGlow",border:"border"};
  for(const [k,v] of Object.entries(CONFIG.theme))document.documentElement.style.setProperty("--"+(map[k]||k),v);
  $("#openingTitle").textContent=CONFIG.opening.title;
  $("#openingSubtitle").textContent=CONFIG.opening.subtitle;
  $("#birthdayLead").textContent="Happy Birthday,";
  $("#birthdayName").textContent=CONFIG.recipientName+"!";
  $("#birthdaySubtitle").textContent=CONFIG.birthday.subtitle;
  $("#birthdayExtra").textContent=CONFIG.birthday.introExtra||"A little moment made just for you.";
  $("#endingName").textContent=CONFIG.recipientName+".";
  $("#signature").textContent=CONFIG.signature;
  $("#loadingText").textContent=CONFIG.loadingText;
  $("#giftText").textContent=CONFIG.giftText;
  Object.entries({p1:CONFIG.letter.paragraph1,p2:CONFIG.letter.paragraph2,p3:CONFIG.letter.paragraph3,p4:CONFIG.letter.paragraph4,p5:CONFIG.letter.paragraph5,ps:CONFIG.letter.ps}).forEach(([k,v])=>{const e=document.querySelector(`[data-letter="${k}"]`);if(e)e.textContent=v});
  renderPhotos();renderMemories();renderPlaylist();renderMessages();
}

function makeStars(){
  const root=$("#stars"),spark=$("#sparkles"),fall=$("#fallingStars"),dust=$("#dust");
  const chars=["✦","✧","★","·"];
  for(let i=0;i<92;i++){
    const s=document.createElement("span");s.className="star";s.textContent=chars[Math.floor(Math.random()*chars.length)];
    s.style.left=Math.random()*100+"%";s.style.top=Math.random()*100+"%";
    const size=i%17===0?13+Math.random()*7:i%5===0?8+Math.random()*6:4+Math.random()*7;
    s.style.setProperty("--s",size+"px");
    s.style.setProperty("--o",(.18+Math.random()*.72).toFixed(2));
    s.style.setProperty("--d",[12,18,24,30,36][i%5]+Math.random()*4+"s");s.style.setProperty("--delay",-Math.random()*24+"s");
    s.style.setProperty("--x",(-20+Math.random()*40)+"px");s.style.setProperty("--y",(-18+Math.random()*36)+"px");s.style.setProperty("--x2",(-25+Math.random()*50)+"px");s.style.setProperty("--y2",(-25+Math.random()*50)+"px");root.appendChild(s);
  }
  for(let i=0;i<32;i++){
    const s=document.createElement("span");s.className="spark";s.textContent=i%2?"✧":"✦";s.style.left=Math.random()*100+"%";s.style.top=Math.random()*100+"%";s.style.setProperty("--s",7+Math.random()*7+"px");s.style.setProperty("--d",8+Math.random()*10+"s");s.style.setProperty("--delay",-Math.random()*16+"s");s.style.setProperty("--x",(-14+Math.random()*28)+"px");s.style.setProperty("--y",(-18+Math.random()*36)+"px");spark.appendChild(s);
  }
  for(let i=0;i<12;i++){
    const s=document.createElement("span");s.className="fall-star";s.textContent=i%2?"✧":"✦";s.style.left=(5+Math.random()*90)+"%";s.style.top="-12vh";s.style.setProperty("--s",5+Math.random()*7+"px");s.style.setProperty("--d",18+Math.random()*16+"s");s.style.setProperty("--delay",-Math.random()*25+"s");s.style.setProperty("--dx",(-15+Math.random()*45)+"px");s.style.setProperty("--dx2",(-25+Math.random()*80)+"px");fall.appendChild(s);
  }
  for(let i=0;i<34;i++){
    const s=document.createElement("span");s.className="dust-particle";s.style.left=Math.random()*100+"%";s.style.top=Math.random()*100+"%";s.style.setProperty("--o",(.12+Math.random()*.3).toFixed(2));s.style.setProperty("--d",10+Math.random()*18+"s");s.style.setProperty("--delay",-Math.random()*15+"s");s.style.setProperty("--x",(-12+Math.random()*24)+"px");s.style.setProperty("--y",(-20+Math.random()*40)+"px");s.style.setProperty("--x2",(-20+Math.random()*40)+"px");s.style.setProperty("--y2",(-15+Math.random()*30)+"px");dust.appendChild(s);
  }
}

function updateProgress(){
  const max=document.documentElement.scrollHeight-innerHeight;
  $("#progress").style.width=(max>0?scrollY/max*100:0)+"%";
  if(scrollY>innerHeight*.35)$("#soundPill").classList.add("visible");
}
window.addEventListener("scroll",updateProgress,{passive:true});

function prepareSceneReveal(scene){
  if(scene.id==='birthday')return;
  const items=[];
  const add=(el)=>{if(el&&!items.includes(el))items.push(el)};
  const title=scene.querySelector('.scene-title');
  if(title){
    add(title.querySelector('.eyebrow'));
    add(title.querySelector('h2'));
    add(title.querySelector('.letter-subtitle'));
    [...title.children].forEach(el=>add(el));
  }
  const selectors={
    letter:['.letter-card'],
    photos:['.photo-card','.collage-tip'],
    memories:['.memory'],
    music:['.player-shell','.song','.audio-help'],
    messages:['.message-card'],
    reasons:['.jar-wrap','.share-jar','.reason-card'],
    ending:['.final-orb','.eyebrow','h2','.sub','.final-divider','.tiny-end']
  };
  (selectors[scene.id]||[]).forEach(sel=>scene.querySelectorAll(sel).forEach(add));
  items.forEach((el,i)=>{
    el.classList.remove('enter');
    el.classList.add('scroll-reveal');
    el.style.setProperty('--reveal-delay',`${i*130}ms`);
  });
}

const sceneObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting&&entry.intersectionRatio>.28){
    if(!entry.target.dataset.revealPrepared)prepareSceneReveal(entry.target),entry.target.dataset.revealPrepared='true';
    entry.target.classList.add("in-view");
    if(entry.target.id==='birthday') playBirthdayIntro();
  }
}),{threshold:[.28]});

function observeScenes(){$$('.scene').forEach(s=>{prepareSceneReveal(s);s.dataset.revealPrepared='true';sceneObserver.observe(s)});}

function updateDots(){$$('#pinDots i').forEach((d,i)=>d.classList.toggle('on',i<pin.length))}

function pinFail(){
  $("#pinStatus").textContent="Wrong code — try again";$("#pinStatus").classList.add("error");
  $("#keypad").classList.remove("shake");void $("#keypad").offsetWidth;$("#keypad").classList.add("shake");
  setTimeout(()=>{pin="";updateDots();$("#pinStatus").textContent="";$("#pinStatus").classList.remove("error")},500);
}

function pinSuccess(){
  $("#pinStatus").textContent="Unlocked ♥";
  $("#keypad").classList.add("success");
  $("#pinStage").classList.add("pin-complete");
  burstStars(20,50,50,true);
  setTimeout(()=>showGiftStage(),900);
}

$$('#keypad button').forEach(btn=>btn.addEventListener('click',()=>{
  const k=btn.dataset.key;
  if(k==='clear')pin='';else if(k==='back')pin=pin.slice(0,-1);else if(pin.length<CONFIG.secretCode.length)pin+=k;
  updateDots();
  if(pin.length===CONFIG.secretCode.length){pin===CONFIG.secretCode?pinSuccess():pinFail()}
}));

function showGiftStage(){
  $("#pinStage").classList.add("hidden-stage");
  const gift=$("#giftStage");gift.classList.remove("hidden-stage");gift.setAttribute("aria-hidden","false");
}

function openGift(){
  if(experienceUnlocked)return;
  const gift=$("#giftStage");
  gift.classList.add("opening");
  burstStars(48,50,48,true);
  setTimeout(()=>{
    experienceUnlocked=true;
    document.body.classList.remove("locked");
    $("#storyShell").classList.add("unlocked");
    $("#storyShell").setAttribute("aria-hidden","false");
    gift.classList.add("hidden-stage");
    gift.setAttribute("aria-hidden","true");
    observeScenes();
    updateProgress();
    document.getElementById("birthday").classList.add("in-view");
    playBirthdayIntro();
  },1000);
}
function showBirthdayPopup(){
  if(popupShown)return;
  popupShown=true;
  const popup=$("#birthdayPopup");
  popup.classList.add("show");
  popup.setAttribute("aria-hidden","false");
  burstFireworks();
  burstStars(26,50,43,true);
}
function closeBirthdayPopup(){
  const popup=$("#birthdayPopup");
  popup.classList.remove("show");
  popup.setAttribute("aria-hidden","true");
  burstStars(16,50,43,true);
}
$("#birthdayPopupClose").addEventListener("click",closeBirthdayPopup);
$("#birthdayPopup").addEventListener("click",e=>{if(e.target.id==='birthdayPopup')closeBirthdayPopup()});
$("#giftObject").addEventListener("click",openGift);

function renderPhotos(){
  const box=$("#photoCollage");box.innerHTML="";
  const p=(CONFIG.photos||[])[0];
  const card=document.createElement("button");
  card.type="button";
  card.className="photo-card single-memory"+(p?'':' placeholder');
  if(p){
    card.innerHTML=`<span class="corner corner-tl">✦</span><span class="corner corner-tr">✧</span><span class="memory-no">${escapeHtml(p.label||"MEMORY 01")}</span><span class="photo-inner-frame"><img src="${escapeAttr(p.src)}" alt="${escapeHtml(p.caption||"Chatrine memory")}"></span><span class="caption">${escapeHtml(p.caption||"")}</span><span class="corner corner-br">✦</span>`;
    card.addEventListener('click',()=>openLightbox(0));
  }else card.innerHTML='<span class="placeholder-text">Add photo in CONFIG</span>';
  box.appendChild(card);
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
function escapeAttr(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'%22',"'":'%27'}[m]))}

function openLightbox(i){
  if(!CONFIG.photos[i])return;
  photoIndex=i;
  const p=CONFIG.photos[i];
  $("#lightboxImage").src=p.src;
  $("#lightboxCaption").textContent=p.caption||'';
  $("#lightboxLabel").textContent=p.label||`MEMORY ${String(i+1).padStart(2,'0')}`;
  $("#lightbox").classList.add('show');
  $("#lightbox").setAttribute('aria-hidden','false');
  burstStars(14,50,50,true);
}
function closeLightbox(){$("#lightbox").classList.remove('show');$("#lightbox").setAttribute('aria-hidden','true')}
$("#lightboxClose").addEventListener('click',closeLightbox);$("#lightbox").addEventListener('click',e=>{if(e.target.id==='lightbox')closeLightbox()});

function renderMemories(){$("#timeline").innerHTML=(CONFIG.memories||[]).map((m,i)=>`<article class="memory"><small>${escapeHtml(m.label||`MEMORY ${i+1}`)}</small><h3>${escapeHtml(m.title||'A memory')}</h3><p>${escapeHtml(m.text||'')}</p></article>`).join('')}
function renderMessages(){$("#messageStack").innerHTML=(CONFIG.specialMessages||[]).map((m,i)=>`<article class="message-card"><small>A LITTLE MESSAGE ${String(i+1).padStart(2,'0')}</small><p>${escapeHtml(m)}</p></article>`).join('')}

function renderPlaylist(){
  $("#playlist").innerHTML=(CONFIG.songs||[]).map((s,i)=>`<button type="button" class="song ${i===0?'active':''}" data-i="${i}"><span class="icon">♫</span><strong>${escapeHtml(s.title)}</strong><small>${escapeHtml(s.artist)}</small></button>`).join('');
  $$('.song').forEach(b=>b.addEventListener('click',()=>loadTrack(Number(b.dataset.i),true)));
  if(CONFIG.songs.length)loadTrack(0,false);
}
function loadTrack(i,autoplay){
  if(!CONFIG.songs.length)return;trackIndex=(i+CONFIG.songs.length)%CONFIG.songs.length;const s=CONFIG.songs[trackIndex];audio.src=s.src;audio.currentTime=0;$("#trackTitle").textContent=s.title;$("#trackArtist").textContent=s.artist;$("#miniSong").textContent=s.title;$("#progressRange").value=0;$("#currentTime").textContent='0:00';$("#duration").textContent='0:00';$$('.song').forEach((b,j)=>b.classList.toggle('active',j===trackIndex));$("#album").style.backgroundImage=s.cover?`url("${escapeAttr(s.cover)}")`:'';if(autoplay)audio.play().catch(()=>{});
}
$("#playSong").addEventListener('click',()=>{if(audio.paused)audio.play().catch(()=>{});else audio.pause()});$("#prevSong").addEventListener('click',()=>loadTrack(trackIndex-1,true));$("#nextSong").addEventListener('click',()=>loadTrack(trackIndex+1,true));audio.addEventListener('play',()=>$("#playSong").textContent='Ⅱ');audio.addEventListener('pause',()=>$("#playSong").textContent='▶');audio.addEventListener('ended',()=>loadTrack(trackIndex+1,true));audio.addEventListener('timeupdate',()=>{if(audio.duration){$("#progressRange").value=audio.currentTime/audio.duration*100;$("#currentTime").textContent=fmt(audio.currentTime);$("#duration").textContent=fmt(audio.duration)}});$("#progressRange").addEventListener('input',e=>{if(audio.duration)audio.currentTime=e.target.value/100*audio.duration});function fmt(n){n=Math.floor(n||0);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
$("#soundPill").addEventListener('click',()=>{if(audio.src&&!audio.paused)audio.pause();else if(audio.src)audio.play().catch(()=>{});else document.getElementById('music').scrollIntoView({behavior:'smooth'})});

$("#shakeJar").addEventListener('click',()=>{
  if(!reasonPool.length)reasonPool=[...CONFIG.reasons];if(!reasonPool.length)return;
  const i=Math.floor(Math.random()*reasonPool.length),msg=reasonPool.splice(i,1)[0],jar=$("#jar");jar.classList.remove('shake');void jar.offsetWidth;jar.classList.add('shake');$("#reasonCard").classList.remove('revealed');
  setTimeout(()=>{$("#reasonCard").querySelector('span').textContent=msg;$("#reasonCard").classList.add('revealed');burstStars(13,0,0,false)},270);
});

function burstFireworks(){
  const host=$("#fireworks");
  if(!host)return;
  host.innerHTML="";
  const points=[[20,27],[50,20],[80,29],[34,45],[68,42]];
  points.forEach((pt,index)=>{
    setTimeout(()=>{
      const burst=document.createElement('div');
      burst.className='firework-burst';
      burst.style.left=pt[0]+'%';
      burst.style.top=pt[1]+'%';
      const count=18+Math.floor(Math.random()*8);
      for(let i=0;i<count;i++){
        const part=document.createElement('i');
        const a=(Math.PI*2*i/count)+(Math.random()-.5)*.22;
        const dist=18+Math.random()*38;
        part.style.setProperty('--fx',Math.cos(a)*dist+'px');
        part.style.setProperty('--fy',Math.sin(a)*dist+'px');
        part.style.setProperty('--fd',(0.8+Math.random()*.65)+'s');
        part.style.setProperty('--fs',(2+Math.random()*3.5)+'px');
        burst.appendChild(part);
      }
      host.appendChild(burst);
      setTimeout(()=>burst.remove(),1700);
    },index*330);
  });
  setTimeout(()=>{host.innerHTML=''},4700);
}

function burstStars(count,centerX=50,centerY=50,global=false){
  const host=$("#sparkles");
  for(let i=0;i<count;i++){
    const s=document.createElement('span');s.className='burst-star';s.textContent=i%2?'✦':'✧';s.style.left=centerX+'%';s.style.top=centerY+'%';s.style.setProperty('--bx',((Math.random()-.5)*(global?85:56))+'vw');s.style.setProperty('--by',((Math.random()-.5)*(global?90:45))+'vh');s.style.setProperty('--s',(6+Math.random()*8)+'px');host.appendChild(s);setTimeout(()=>s.remove(),950);
  }
}

let lastScroll=0;
window.addEventListener('scroll',()=>{
  if(!experienceUnlocked)return;
  const y=window.scrollY;
  if(Math.abs(y-lastScroll)>1){
    const stars=$$('#stars .star');
    const sparkles=$$('#sparkles .spark');
    const factor=Math.min(y/1600,1);
    stars.forEach((s,i)=>s.style.marginTop=((i%3===0?1:-1)*factor*(i%4+1)*3)+'px');
    sparkles.forEach((s,i)=>s.style.marginTop=((i%2?1:-1)*factor*(i%3+1)*5)+'px');
    lastScroll=y;
  }
},{passive:true});

function playBirthdayIntro(){
  if(birthdayIntroPlayed)return;
  birthdayIntroPlayed=true;

  // Main birthday greeting: visible immediately, with no typing or long delay.
  const lead=$("#birthdayLead");
  const name=$("#birthdayName");
  const eyebrow=$("#birthdayEyebrow");
  const subtitle=$("#birthdaySubtitle");
  const extra=$("#birthdayExtra");

  lead.textContent="Happy Birthday,";
  name.textContent=CONFIG.recipientName+"!";
  [lead,name].forEach(el=>{
    if(!el)return;
    el.classList.remove("typed-reveal","typing-done");
    el.style.opacity="1";
    el.style.transform="none";
    el.style.filter="none";
  });

  // Supporting text follows with a short, subtle reveal.
  [eyebrow,subtitle,extra].forEach((el,i)=>{
    if(!el)return;
    el.classList.remove("typed-reveal","typing-done","intro-support-reveal");
    el.style.setProperty("--intro-delay",`${140+i*180}ms`);
    void el.offsetWidth;
    el.classList.add("intro-support-reveal");
  });

  // Keep the existing popup, without delaying the main greeting.
  setTimeout(showBirthdayPopup,2100);
}

function preloadImages(){
  const urls=[];
  (CONFIG.photos||[]).forEach(p=>p?.src&&urls.push(p.src));
  (CONFIG.songs||[]).forEach(s=>s?.cover&&urls.push(s.cover));
  return Promise.all(urls.map(src=>new Promise(resolve=>{const img=new Image();img.onload=img.onerror=resolve;img.src=src}))).catch(()=>{});
}

async function boot(){
  applyConfig();makeStars();updateProgress();
  const minDelay=new Promise(r=>setTimeout(r,520));
  await Promise.all([minDelay,preloadImages()]);
  $("#loadingText").classList.add('fade');
  $("#loadingStage").classList.add('loading-complete');
  burstStars(12,50,50,true);
  setTimeout(()=>{
    $("#loadingStage").classList.add('fade-out');
    $("#pinStage").classList.remove('hidden-stage');$("#pinStage").setAttribute('aria-hidden','false');
    setTimeout(()=>$("#loadingStage").remove(),800);
  },420);
}

window.addEventListener('load',boot,{once:true});
