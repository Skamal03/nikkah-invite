/* ===== WEDDING INVITE UPGRADE (load with defer, after your existing script) ===== */
(function(){
'use strict';
var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var FINE = window.matchMedia && matchMedia('(pointer: fine)').matches;
var WA_NUMBER = '923000000000'; // <-- put the couple’s WhatsApp number here (country code, no + or spaces)
var $ = function(s,r){ return (r||document).querySelector(s); };
var $$ = function(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
var isUr = function(){ return document.body.classList.contains('urdu'); };

/* ---------- toast ---------- */
var toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl);
var tt;
function toast(m){ toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(function(){ toastEl.classList.remove('show'); }, 3200); }

/* ---------- petals + confetti canvas ---------- */
var cv = document.createElement('canvas'); cv.className = 'fx'; cv.setAttribute('aria-hidden','true'); document.body.appendChild(cv);
var cx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1);
function size(){ W = innerWidth; H = innerHeight; cv.width = W*dpr; cv.height = H*dpr; cx.setTransform(dpr,0,0,dpr,0,0); }
size(); addEventListener('resize', size);
var COLS = ['#DCC48F','#C6A199','#B08D4F','#F6EFE2','#E8B04B'];
var petals = [], bits = [], vel = 0, lastY = scrollY;
function petal(top){
  return { x:Math.random()*W, y: top ? -20 : Math.random()*H, r:4+Math.random()*5, s:.35+Math.random()*.6,
    sw:Math.random()*6.28, sv:.01+Math.random()*.015, rot:Math.random()*6.28, rv:(Math.random()-.5)*.03,
    c:COLS[(Math.random()*3)|0], o:.35+Math.random()*.35 };
}
if(!RM){ for(var pi=0; pi<(innerWidth<640?14:26); pi++) petals.push(petal(false)); }
function confetti(x,y,n){
  if(RM) n = Math.min(n,12);
  for(var i=0;i<n;i++){
    var a = Math.random()*6.28, v = 3+Math.random()*7;
    bits.push({ x:x, y:y, vx:Math.cos(a)*v, vy:Math.sin(a)*v-5, w:5+Math.random()*5, h:3+Math.random()*4,
      rot:Math.random()*6.28, rv:(Math.random()-.5)*.4, c:COLS[(Math.random()*COLS.length)|0], l:1 });
  }
}
var marqBand = $('.marquee-band'), lastSk = 0;
function loop(){
  cx.clearRect(0,0,W,H);
  var dy = scrollY - lastY; lastY = scrollY; vel += (dy - vel)*.1;
  petals.forEach(function(p,i){
    p.sw += p.sv; p.y += p.s + Math.max(-1.5, Math.min(3, vel*.25)); p.x += Math.sin(p.sw)*.6; p.rot += p.rv;
    if(p.y > H+20 || p.y < -40){ petals[i] = petal(true); if(vel < 0) petals[i].y = H+10; return; }
    cx.save(); cx.translate(p.x,p.y); cx.rotate(p.rot); cx.globalAlpha = p.o; cx.fillStyle = p.c;
    cx.beginPath(); cx.ellipse(0,0,p.r,p.r*.55,0,0,6.28); cx.fill(); cx.restore();
  });
  for(var j=bits.length-1; j>=0; j--){
    var b = bits[j]; b.vy += .28; b.vx *= .99; b.x += b.vx; b.y += b.vy; b.rot += b.rv; b.l -= .012;
    if(b.l <= 0 || b.y > H+20){ bits.splice(j,1); continue; }
    cx.save(); cx.translate(b.x,b.y); cx.rotate(b.rot); cx.globalAlpha = Math.min(1,b.l*2); cx.fillStyle = b.c;
    cx.fillRect(-b.w/2,-b.h/2,b.w,b.h); cx.restore();
  }
  if(marqBand && !RM){
    var sk = Math.max(-8, Math.min(8, vel*-.5)); sk = Math.round(sk*10)/10;
    if(sk !== lastSk){ lastSk = sk; marqBand.style.setProperty('--sk', sk+'deg'); }
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ---------- sparkles: tap burst + cursor trail ---------- */
function spark(x,y,big){
  var s = document.createElement('i'); s.className = 'spark'; s.style.left = x+'px'; s.style.top = y+'px';
  s.style.setProperty('--dx', ((Math.random()-.5)*(big?170:30))+'px');
  s.style.setProperty('--dy', ((Math.random()-.5)*(big?170:30)+(big?0:16))+'px');
  if(big){ s.style.width = s.style.height = (6+Math.random()*9)+'px'; }
  document.body.appendChild(s); setTimeout(function(){ s.remove(); }, 850);
}
var intro = $('#intro');
if(intro){
  intro.setAttribute('role','button'); intro.setAttribute('aria-label','Open the invitation'); intro.tabIndex = 0;
  intro.addEventListener('keydown', function(e){ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); intro.click(); } });
  intro.addEventListener('click', function(e){
    var x = e.clientX || innerWidth/2, y = e.clientY || innerHeight/2;
    if(!RM){ for(var i=0;i<20;i++) spark(x,y,true); }
    setTimeout(function(){ confetti(innerWidth/2, innerHeight*.55, 40); }, 700);
  });
}
if(FINE && !RM){
  var lt = 0;
  addEventListener('mousemove', function(e){ var n = Date.now(); if(n-lt < 45) return; lt = n; spark(e.clientX,e.clientY,false); }, {passive:true});
}

/* ---------- couple sketch fallback (rings draw themselves) ---------- */
var img = $('#couple-sketch');
function sketchFallback(){
  if(!img || !img.parentNode) return;
  var d = document.createElement('div');
  d.innerHTML = '<svg class="rings" viewBox="0 0 200 120" fill="none" stroke="#B08D4F" stroke-width="1.6" aria-hidden="true">'
    + '<circle class="rg" cx="78" cy="64" r="34"/><circle class="rg" cx="122" cy="64" r="34" stroke="#C6A199"/>'
    + '<path class="rg" d="M100 12l4 8 8 1-6 6 2 9-8-4-8 4 2-9-6-6 8-1z"/></svg>';
  img.replaceWith(d.firstChild);
}
if(img){ if(img.complete && img.naturalWidth === 0) sketchFallback(); img.addEventListener('error', sketchFallback); }

/* ---------- tag elements for scroll animations ---------- */
function tag(el,type,d){ if(!el) return; el.setAttribute('data-anim',type); el.style.setProperty('--dl',(d||0)+'s'); }
$$('.event-card').forEach(function(card,i){
  tag($('.event-art',card), i%2 ? 'right' : 'left', 0);
  tag($('.event-copy',card), i%2 ? 'left' : 'right', .15);
});
$$('.moment-slide').forEach(function(s){ tag(s,'zoom',0); });
$$('.dress-card').forEach(function(c,i){ c.classList.remove('reveal-child'); c.removeAttribute('data-d'); tag(c,'flip',i*.15); });
$$('.travel-col').forEach(function(c,i){ c.classList.remove('reveal-child'); c.removeAttribute('data-d'); tag(c, i ? 'right' : 'left', 0); });

if('IntersectionObserver' in window){
  var ao = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting) return;
      var el = e.target; el.classList.add('anim-in'); ao.unobserve(el);
      setTimeout(function(){ el.classList.add('anim-done'); }, 1300 + (parseFloat(el.style.getPropertyValue('--dl'))||0)*1000);
    });
  }, { threshold:.12, rootMargin:'0px 0px -6% 0px' });
  $$('[data-anim]').forEach(function(el){ ao.observe(el); });
  var ro = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in-view'); ro.unobserve(e.target); } });
  }, { threshold:0, rootMargin:'0px 0px -8% 0px' });
  $$('.reveal').forEach(function(el){ ro.observe(el); });
} else {
  $$('[data-anim]').forEach(function(el){ el.classList.add('anim-in','anim-done'); });
  $$('.reveal').forEach(function(el){ el.classList.add('in-view'); });
}

/* ---------- section dot nav + floating RSVP button ---------- */
var mo = $('.moments'), dr = $('.dress-section'), tr = $('.travel-section');
if(mo) mo.id = 'moments'; if(dr) dr.id = 'dress'; if(tr) tr.id = 'travel';
var defs = [['hero','Welcome','خوش آمدید'],['celebrations','Events','جشن'],['moments','Moments','لمحے'],
            ['dress','Dress code','لباس'],['travel','Travel','سفر'],['rsvp','RSVP','جواب']];
var nav = document.createElement('nav'); nav.className = 'dotnav'; nav.setAttribute('aria-label','Sections');
var links = defs.map(function(d){
  var a = document.createElement('a'); a.href = '#'+d[0]; a.setAttribute('data-label',d[1]); a.setAttribute('aria-label',d[1]);
  a.addEventListener('click', function(e){ e.preventDefault(); var t = document.getElementById(d[0]); if(t) t.scrollIntoView({behavior:'smooth',block:'start'}); });
  nav.appendChild(a); return a;
});
document.body.appendChild(nav);
var fab = document.createElement('button'); fab.type = 'button'; fab.className = 'rsvp-fab'; fab.textContent = 'RSVP';
document.body.appendChild(fab);
fab.addEventListener('click', function(){ var t = $('#rsvp'); if(t) t.scrollIntoView({behavior:'smooth',block:'center'}); });

/* ---------- countdown: add seconds ---------- */
var cd = $('.countdown'), secN = null, secL = null;
if(cd){
  var sep = document.createElement('div'); sep.className = 'count-sep';
  var blk = document.createElement('div'); blk.className = 'count-block reveal-child'; blk.setAttribute('data-d','3');
  blk.innerHTML = '<span class="count-num" id="c-secs">—</span><span class="count-label" id="t-secs">seconds</span>';
  cd.appendChild(sep); cd.appendChild(blk);
  secN = $('#c-secs'); secL = $('#t-secs');
  var target = new Date('2027-08-24T20:00:00');
  setInterval(function(){
    var d = Math.max(0, target - new Date()); secN.textContent = Math.floor((d%60000)/1000);
    if(!RM){ secN.classList.remove('tp'); void secN.offsetWidth; secN.classList.add('tp'); }
  }, 1000);
}

/* ---------- moments carousel: centre scale, drag, clickable dots ---------- */
var mt = $('#moments-track'), ms = $$('.moment-slide');
function momentScale(){
  if(!mt) return; var c = mt.getBoundingClientRect(), mid = c.left + c.width/2;
  ms.forEach(function(s){
    var r = s.getBoundingClientRect(), d = Math.abs(r.left + r.width/2 - mid)/(c.width/2);
    s.style.setProperty('--s', (1 - Math.min(1,d)*.1).toFixed(3));
  });
}
if(mt){
  mt.addEventListener('scroll', momentScale, {passive:true}); addEventListener('resize', momentScale); momentScale();
  $$('.m-dot').forEach(function(d,i){
    d.style.cursor = 'pointer';
    d.addEventListener('click', function(){ if(ms[i]) ms[i].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}); });
  });
  if(FINE){
    var down = false, sx = 0, sl = 0; mt.style.cursor = 'grab';
    mt.addEventListener('mousedown', function(e){ down = true; sx = e.pageX; sl = mt.scrollLeft; mt.style.scrollSnapType = 'none'; mt.style.cursor = 'grabbing'; });
    addEventListener('mouseup', function(){ if(!down) return; down = false; mt.style.scrollSnapType = ''; mt.style.cursor = 'grab'; });
    addEventListener('mousemove', function(e){ if(down) mt.scrollLeft = sl - (e.pageX - sx); });
  }
}

/* ---------- scroll handler: parallax art, active nav, FAB ---------- */
var parEls = $$('.event-art svg'), pending = false, rsvpEl = $('#rsvp');
function onScroll(){
  if(pending) return; pending = true;
  requestAnimationFrame(function(){
    pending = false; var vh = innerHeight;
    if(!RM){
      parEls.forEach(function(s){
        var r = s.parentNode.getBoundingClientRect(); if(r.bottom < 0 || r.top > vh) return;
        var p = (r.top + r.height/2 - vh/2)/vh; s.style.transform = 'translateY('+(p*-18).toFixed(1)+'px) scale(1.16)';
      });
    }
    var act = 0;
    defs.forEach(function(d,i){ var el = document.getElementById(d[0]); if(el && el.getBoundingClientRect().top <= vh*.45) act = i; });
    links.forEach(function(a,i){ a.classList.toggle('active', i === act); });
    nav.classList.toggle('show', scrollY > vh*.5);
    var rs = rsvpEl ? rsvpEl.getBoundingClientRect() : null;
    fab.classList.toggle('show', scrollY > vh*.7 && !(rs && rs.top < vh*.8 && rs.bottom > 0));
  });
}
addEventListener('scroll', onScroll, {passive:true}); addEventListener('resize', onScroll); onScroll();

/* ---------- buttons: ripple + magnetic ---------- */
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('.pill,.submit-btn,.chip,.fu-btn,.rsvp-fab,.wa-btn'); if(!b) return;
  var r = b.getBoundingClientRect(), d = Math.max(r.width,r.height)*2, s = document.createElement('span');
  s.className = 'ripple';
  s.style.cssText = 'width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
  b.appendChild(s); setTimeout(function(){ s.remove(); }, 700);
});
if(FINE && !RM){
  $$('.pill,.submit-btn').forEach(function(b){
    b.addEventListener('mousemove', function(e){
      var r = b.getBoundingClientRect();
      b.style.translate = ((e.clientX-r.left-r.width/2)*.18)+'px '+((e.clientY-r.top-r.height/2)*.3)+'px';
    });
    b.addEventListener('mouseleave', function(){ b.style.translate = ''; });
  });
}
$$('.stepper button').forEach(function(b){
  b.addEventListener('click', function(){ var g = $('#guest-count'); g.classList.remove('bump'); void g.offsetWidth; g.classList.add('bump'); });
});

/* ---------- scratch cards: celebrate when both are revealed ---------- */
var sc = $$('[data-scratch]'), scDone = false;
var scIv = setInterval(function(){
  if(scDone){ clearInterval(scIv); return; }
  if(sc.length && sc.every(function(c){ return c.style.display === 'none'; })){
    scDone = true; var r = $('.scratch-row').getBoundingClientRect();
    confetti(r.left + r.width/2, r.top + r.height/2, 90);
    toast(isUr() ? '24 اگست کو ملاقات ہوگی ✦' : 'See you on 24 August ✦');
  }
}, 800);

/* ---------- RSVP: validation, success state, WhatsApp hand-off ---------- */
var form = $('.rsvp-frame form'), nameI = $('#fname');
function attending(){ return $$('#chip-row .chip.selected').map(function(c){ return c.textContent.trim(); }); }
function buildMsg(){
  var n = nameI.value.trim(), ev = attending(), g = $('#guest-count').textContent, m = $('#msg').value.trim();
  var t = 'Assalam-o-Alaikum! This is ' + n + '. ';
  t += ev.length ? ('I will be joining you for: ' + ev.join(', ') + '. Guests: ' + g + '.') : 'Sadly I won’t be able to make it.';
  if(m) t += '\n\n“' + m + '”';
  return t;
}
function waLink(t){ return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t); }
var wl = $('#t-wa-l');
if(wl){
  wl.target = '_blank'; wl.rel = 'noopener';
  wl.addEventListener('click', function(){
    wl.href = waLink(nameI.value.trim() ? buildMsg() : 'Assalam-o-Alaikum! I’d like to RSVP for Meher & Zoraiz’s wedding.');
  });
}
if(form && nameI){
  form.removeAttribute('onsubmit');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var name = nameI.value.trim(), ur = isUr();
    if(!name){
      nameI.classList.remove('shake'); void nameI.offsetWidth; nameI.classList.add('shake'); nameI.focus();
      toast(ur ? 'براہِ کرم پہلے اپنا نام لکھیں' : 'Please tell us your name first'); return;
    }
    var yes = attending().length > 0, msg = buildMsg();
    var done = document.createElement('div'); done.className = 'rsvp-done';
    done.innerHTML = '<svg width="76" height="76" viewBox="0 0 76 76" fill="none" stroke="#B08D4F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle class="tick-c" cx="38" cy="38" r="33"/><path class="tick-p" d="M24 39l10 10 18-21"/></svg><h3></h3><p></p><a class="wa-btn" target="_blank" rel="noopener"></a>';
    $('h3',done).textContent = yes ? (ur ? 'شکریہ، ' + name : 'Thank you, ' + name) : (ur ? 'آپ کی کمی محسوس ہوگی، ' + name : 'We’ll miss you, ' + name);
    $('p',done).textContent = yes
      ? (ur ? 'ایک آخری قدم: واٹس ایپ پر اپنا جواب بھیج دیں تاکہ ہم آپ کی نشست محفوظ کر لیں۔' : 'One last step: send your reply on WhatsApp so we can save your seat.')
      : (ur ? 'بتانے کا شکریہ۔ آپ ہماری دعاؤں میں رہیں گے۔' : 'Thank you for letting us know. You’ll be in our hearts.');
    var a = $('a',done); a.textContent = ur ? 'واٹس ایپ پر بھیجیں' : 'SEND ON WHATSAPP'; a.href = waLink(msg);
    form.style.transition = 'opacity .4s ease'; form.style.opacity = '0';
    setTimeout(function(){
      form.style.display = 'none'; form.parentNode.insertBefore(done, form);
      var r = done.getBoundingClientRect(); if(yes) confetti(r.left + r.width/2, r.top + 40, 120);
    }, 420);
  });
}

/* ---------- keep injected text in sync with the language toggle ---------- */
function langSync(){
  var ur = isUr();
  fab.textContent = ur ? 'جواب دیں' : 'RSVP';
  if(secL) secL.textContent = ur ? 'سیکنڈ' : 'seconds';
  links.forEach(function(a,i){ var l = ur ? defs[i][2] : defs[i][1]; a.setAttribute('data-label', l); a.setAttribute('aria-label', l); });
}
new MutationObserver(langSync).observe(document.body, { attributes:true, attributeFilter:['class'] });
langSync();
})();
