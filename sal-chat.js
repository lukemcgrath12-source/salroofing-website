/* SAL Roofing website assistant: chat button, panel, scripted backup and the details card.
   Leads go by email through the same Formspree form as the quote form.
   Only sal-roofing.com.au sends real leads. Previews show the card but send nothing. */
(function () {
  if (window.salChat) return; window.salChat = 1;
  var LIVE = /(^|\.)sal-roofing\.com\.au$/.test(location.hostname), TEL = '0432910369', FORM = 'https://formspree.io/f/xbdvyavy', SK = 'sal_chat';
  var HI = "Hi, I'm the SAL Roofing assistant. Tell me what's going on and I'll get the details to the SAL team so we can call you back.";
  var CHIPS = ["It's an emergency", 'I need a quote', 'Do you cover my suburb?', "I'm a builder"];
  var blank = function () { return { msgs: [{ r: 'a', t: HI }], lead: { job: '', suburb: '', name: '', phone: '', timing: '' }, urgent: false, ready: false, sent: false, script: false, ask: '' }; };
  var S; try { S = JSON.parse(sessionStorage.getItem(SK)); } catch (e) {} if (!S || !S.msgs) S = blank();
  var utm = new URLSearchParams(location.search).get('utm_source'); if (utm) S.src = utm.slice(0, 60);
  var busy = false, D = null;
  function save() { try { sessionStorage.setItem(SK, JSON.stringify(S)); } catch (e) {} }
  function ev(n, p) { if (typeof gtag === 'function') gtag('event', n, Object.assign({ page_path: location.pathname }, p)); }

  var css = document.createElement('style');
  css.textContent = `
.lc-b,.lc,.lc *{box-sizing:border-box;font-family:var(--f,'Inter Tight',system-ui,sans-serif)}
.lc-b[hidden],.lc[hidden],.lc-bd[hidden],.lc [hidden]{display:none!important}
.lc-b{position:fixed;right:16px;bottom:16px;z-index:56;display:flex;align-items:center;gap:11px;padding:6px 20px 6px 6px;border:0;border-radius:32px;background:#141A17;color:#fff;font-size:15px;font-weight:600;cursor:pointer;box-shadow:0 0 0 1px rgba(255,255,255,.16),0 16px 36px -12px rgba(20,26,23,.7);transition:bottom .4s,transform .25s}
.lc-b:hover{transform:translateY(-2px)}
.lc-b i{position:relative;flex:none;width:46px;height:46px}.lc-b img,.lc-who img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover}.lc-b i{border-radius:50%;box-shadow:0 0 0 1.5px #C8A86B}
@media(max-width:960px){body:has(.callbar.show) .lc-b{bottom:86px}}
.lc-bd{position:fixed;inset:0;z-index:89;background:rgba(20,26,23,.5)}
@media(min-width:561px){.lc-bd{display:none}}
.lc{position:fixed;right:20px;bottom:20px;z-index:90;width:min(400px,calc(100vw - 32px));height:min(660px,calc(100dvh - 40px));display:flex;flex-direction:column;background:#fff;color:#141A17;border-radius:28px;overflow:hidden;box-shadow:0 40px 90px -24px rgba(20,26,23,.6),0 0 0 1px rgba(20,26,23,.06);font-size:15px;line-height:1.5;animation:lcIn .45s cubic-bezier(.22,1,.36,1)}
@media(max-width:560px){.lc{right:0;left:0;bottom:0;width:auto;height:min(90dvh,760px);border-radius:28px 28px 0 0}}
@keyframes lcIn{from{transform:translateY(28px);opacity:0}}@keyframes lcUp{from{transform:translateY(8px);opacity:0}}
.lc-h{position:relative;flex:none;background:#141A17 center/cover;color:#fff;padding:14px 12px 14px 18px}
.lc-t{display:flex;align-items:center;gap:8px}.lc-t>img{height:38px;width:auto;margin-right:auto}
.lc-t a,.lc-x{display:grid;place-items:center;height:44px;border:0;border-radius:14px;color:#fff;cursor:pointer;text-decoration:none}
.lc-t a{grid-auto-flow:column;gap:8px;padding:0 15px;background:rgba(255,255,255,.12);font-size:14px;font-weight:600}.lc-x{width:44px;background:none}
.lc svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none}
.lc-hi{padding:26px 6px 62px 2px}.lc-hi b{display:block;font-size:33px;line-height:1.1;font-weight:600;letter-spacing:-.035em}.lc-hi b em{color:#C8A86B;font-style:normal}
.lc-hi span{display:block;margin-top:10px;color:#E9DCC1}
.lc-p{display:flex;gap:5px;padding:12px 8px 0 0}.lc-p span{flex:1;padding-top:7px;border-top:3px solid rgba(255,255,255,.2);font-size:12.5px;font-weight:600;color:#AEB7B0;transition:.4s}.lc-p span.ok{border-color:#C8A86B;color:#fff}
.lc-l{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:18px 16px;display:flex;flex-direction:column;gap:8px;background:#fff}
.lc-l.home{padding-top:4px;margin-top:-50px;position:relative;background:none}
.lc-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.lc-g button{display:flex;flex-direction:column;justify-content:space-between;gap:20px;min-height:116px;padding:15px;border:0;border-radius:20px;background:#EEF0EB;color:#141A17;text-align:left;font-size:15px;line-height:1.25;font-weight:600;cursor:pointer;box-shadow:0 0 0 3px #fff;transition:transform .25s,background .25s}
.lc-g button:hover{transform:translateY(-2px);background:#E2E7DF}.lc-g button svg{width:26px;height:26px;color:#8A6B32}
.lc-g button:first-child{background:#C8A86B}.lc-g button:first-child:hover{background:#D3B67F}.lc-g button:first-child svg{color:#141A17}
.lc-who{display:flex;align-items:center;gap:13px;margin-top:10px;padding:4px 2px;color:#59615C;font-size:14px;line-height:1.4}.lc-who i{flex:none;width:56px;height:56px}.lc-who b{display:block;color:#141A17;font-size:15px}
.lc-m{display:flex;align-items:flex-end;gap:8px;max-width:88%}.lc-m>img{flex:none;width:28px;height:28px;border-radius:9px}.lc-m.g{padding-left:36px}
.lc-m p,.lc-u{margin:0;padding:11px 15px;overflow-wrap:anywhere;font-size:15px;color:#141A17;background:#EEF0EB;border-radius:18px 18px 18px 5px}
.lc-u{align-self:flex-end;max-width:82%;background:#141A17;color:#fff;border-radius:18px 18px 5px 18px;margin-block:6px}
.lc-l>:last-child{animation:lcUp .35s ease-out}
.lc-q{display:flex;flex-wrap:wrap;gap:8px;padding:4px 0 4px 36px}.lc-q button{min-height:44px;padding:0 16px;border:1.5px solid #8A6B32;border-radius:22px;background:#fff;color:#141A17;font-size:14px;font-weight:600;cursor:pointer}.lc-q button:hover{background:#F6EFDF}
.lc-w{border-radius:20px;padding:16px;background:#FBE9E7;color:#7C1B24;font-weight:600}.lc-w a{display:flex;align-items:center;justify-content:center;gap:9px;margin-top:13px;min-height:50px;border-radius:14px;background:#b02a37;color:#fff;text-decoration:none;font-size:16px}
.lc-d{display:flex;gap:5px;padding:4px 0}.lc-d u{width:7px;height:7px;border-radius:50%;background:#8A6B32;animation:lcD 1.1s infinite}.lc-d u:nth-child(2){animation-delay:.15s}.lc-d u:nth-child(3){animation-delay:.3s}@keyframes lcD{0%,60%,100%{opacity:.25}30%{opacity:1;transform:translateY(-3px)}}
.lc-k{margin-top:8px;border-radius:22px;background:#EEF0EB;padding:16px;display:grid;grid-template-columns:1fr 1fr;gap:10px}.lc-k>*{grid-column:1/-1}.lc-k .hf{grid-column:auto}
.lc-k .lc-who{margin:0 0 2px;padding:0}.lc-k .lc-who b{font-size:17px}
.lc-k label{font-size:13px;color:#59615C;font-weight:600}.lc-k input,.lc-k textarea{display:block;width:100%;margin-top:4px;padding:11px 13px;border:1px solid transparent;border-radius:13px;background:#fff;color:#141A17;font-size:16px;font-weight:500;resize:none}
.lc-k button{min-height:54px;border:0;border-radius:99px;background:#C8A86B;color:#141A17;font-size:16px;font-weight:600;cursor:pointer}.lc-k small{color:#59615C;font-size:13px;text-align:center}.lc-k .er{color:#b02a37;font-weight:600}.lc-k .er:empty{display:none}
.lc-ok{margin-top:8px;border-radius:22px;padding:24px 20px;background:#141A17;color:#fff;text-align:center}.lc-ok svg{width:52px;height:52px;padding:13px;border-radius:50%;background:#E9DCC1;color:#141A17;stroke-width:2.6;margin:0 auto 12px;display:block}.lc-ok b{display:block;font-size:20px;letter-spacing:-.02em;margin-bottom:4px}.lc-ok span{color:#E9DCC1}
.lc-f{flex:none;display:flex;gap:6px;margin:0 12px;padding:5px;border-radius:20px;background:#EEF0EB;border:1px solid #D3D9D2}.lc-f:focus-within{border-color:#8A6B32;box-shadow:0 0 0 3px rgba(154,122,62,.2)}
.lc-f input{flex:1;min-width:0;min-height:44px;padding:0 13px;border:0;background:none;font-size:16px;color:#141A17;outline:0}.lc-f input::placeholder{color:#5f6862}.lc-f button{display:grid;place-items:center;width:46px;height:44px;border:0;border-radius:15px;background:#141A17;color:#fff;cursor:pointer}
.lc-n{flex:none;padding:8px 16px calc(12px + env(safe-area-inset-bottom,0px));color:#59615C;font-size:12.5px;text-align:center}.lc-n a{color:inherit;text-decoration:underline}
.lc :focus-visible,.lc-b:focus-visible{outline:3px solid #9A7A3E;outline-offset:2px}.lc-h :focus-visible{outline-color:#E9DCC1}.lc-f input:focus-visible{outline:0}.lc button:disabled{opacity:.5}
@media(max-height:680px){.lc-hi{padding:12px 6px 56px 2px}.lc-hi b{font-size:25px}.lc-g button{min-height:92px;gap:10px}}
@media(prefers-reduced-motion:reduce){.lc,.lc *,.lc-b{animation:none!important;transition:none!important}}
.lc-h.home{background-image:linear-gradient(180deg,rgba(20,26,23,.9),rgba(20,26,23,.62)),url(/sal-chat-roof.jpg)}`;
  document.head.appendChild(css);

  var IC = { drop: '<path d="M7 15a4.500 4.500 0 0 1 .3-9A5.500 5.500 0 0 1 18 7.500 3.800 3.800 0 0 1 17.500 15"/><path d="M12.500 11l-2.500 4.500h4L11.500 21"/>', quote: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h4"/>', pin: '<path d="M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>', plan: '<path d="M2.500 13L12 5l9.500 8M6 10.500V19h12v-8.500"/>', call: '<path d="M22 16.920v3a2 2 0 0 1-2.180 2 19.800 19.800 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.120 4.180 2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.13.960.36 1.900.7 2.810a2 2 0 0 1-.45 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.45c.91.340 1.850.570 2.810.700A2 2 0 0 1 22 16.920z"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', send: '<path d="M12 19V5M6 11l6-6 6 6"/>', tick: '<path d="M5 12.500l4.500 4.500L19 7.500"/>' };
  function ic(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
  var FACE = '<img src="/sal-chat-mark.png" alt="" width="96" height="96">', TILES = ['drop', 'quote', 'pin', 'plan'];

  var btn = el('button', 'lc-b', '<i>' + FACE + '</i>Chat to SAL'); btn.type = 'button';
  var bd = el('div', 'lc-bd'); bd.hidden = true;
  var box = el('section', 'lc', '<div class="lc-h"><div class="lc-t"><img src="/sal-roofing-logo.png" alt="SAL Roofing" width="95" height="38"><a href="tel:' + TEL + '">' + ic('call') + 'Call</a><button type="button" class="lc-x" aria-label="Close chat">' + ic('x') + '</button></div>' +
    '<div class="lc-hi"><b>What\'s up with your roof<em>?</em></b><span>Tell our automated assistant and we\'ll call you back.</span></div><div class="lc-p" aria-label="Details collected"><span>Job</span><span>Suburb</span><span>Name</span><span>Phone</span></div></div>' +
    '<div class="lc-l" aria-live="polite"></div><form class="lc-f" data-no-track><input aria-label="Your message" placeholder="Or type it here" maxlength="500" autocomplete="off"><button aria-label="Send">' + ic('send') + '</button></form>' +
    '<div class="lc-n">Automated, so it can get things wrong. <a href="/privacy">Privacy</a></div>');
  box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'SAL Roofing assistant'); box.setAttribute('data-lenis-prevent', '');
  document.body.appendChild(btn); document.body.appendChild(bd); document.body.appendChild(box);
  var log = box.querySelector('.lc-l'), form = box.querySelector('.lc-f'), inp = form.querySelector('input'), go = form.querySelector('button');
  var small = function () { return window.innerWidth <= 560; };

  function open() { box.hidden = bd.hidden = false; btn.hidden = true; if (small()) document.documentElement.style.overflow = 'hidden'; draw(); fit(); if (!small()) inp.focus(); ev('chat_open'); }
  function shut() { box.hidden = bd.hidden = true; btn.hidden = false; document.documentElement.style.overflow = ''; btn.focus(); }
  btn.onclick = open; bd.onclick = shut; box.querySelector('.lc-x').onclick = shut;
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
  /* keep the typing box above the phone keyboard */
  function fit() {
    var v = window.visualViewport; if (!v) return;
    var up = small() && window.innerHeight - v.height > 120;
    box.style.bottom = up ? Math.max(0, window.innerHeight - v.height - v.offsetTop) + 'px' : ''; box.style.height = up ? v.height - 12 + 'px' : '';
    if (!box.hidden) log.scrollTop = S.msgs.length === 1 ? 0 : log.scrollHeight;
  }
  if (window.visualViewport) visualViewport.addEventListener('resize', fit);

  function draw() {
    var home = S.msgs.length === 1; log.textContent = ''; log.className = 'lc-l' + (home ? ' home' : '');
    box.querySelector('.lc-h').classList.toggle('home', home); box.querySelector('.lc-hi').hidden = !home; box.querySelector('.lc-p').hidden = home;
    inp.placeholder = home ? 'Or type it here' : 'Type a message';
    ['job', 'suburb', 'name', 'phone'].forEach(function (f, i) { box.querySelectorAll('.lc-p span')[i].className = S.lead[f] ? 'ok' : ''; });
    if (home) {
      var g = el('div', 'lc-g');
      CHIPS.forEach(function (t, i) { var b = el('button', '', ic(TILES[i])); b.type = 'button'; b.appendChild(document.createTextNode(t)); b.onclick = function () { say(t); }; g.appendChild(b); });
      log.appendChild(g); log.appendChild(el('div', 'lc-who', '<i>' + FACE + '</i><div><b>SAL calls you back</b>Licensed and insured, Lic 497621C. Free inspection, fixed quote.</div>'));
      log.scrollTop = 0; return save();
    }
    S.msgs.slice(1).forEach(function (m, i, a) {
      if (m.ok) { var o = el('div', 'lc-ok', ic('tick') + '<b></b><span></span>'); o.querySelector('b').textContent = m.h; o.querySelector('span').textContent = m.t; return log.appendChild(o); }
      if (m.w) { var w = el('div', 'lc-w'); w.appendChild(document.createTextNode(m.t)); w.appendChild(el('a', '', ic('call') + 'Call SAL now')).href = 'tel:' + TEL; return log.appendChild(w); }
      if (m.r === 'u') { var u = el('div', 'lc-u'); u.textContent = m.t; return log.appendChild(u); }
      log.appendChild(bubble()).querySelector('p').textContent = m.t;
    });
    if (busy) log.appendChild(bubble()).querySelector('p').innerHTML = '<span class="lc-d" role="status" aria-label="Typing"><u></u><u></u><u></u></span>';
    if (S.chips && !busy && !S.ready) { var q = el('div', 'lc-q'); S.chips.forEach(function (t) { var b = el('button'); b.type = 'button'; b.textContent = t; b.onclick = function () { say(t); }; q.appendChild(b); }); log.appendChild(q); }
    if (S.ready && !S.sent && !busy) log.appendChild(card());
    go.disabled = busy; log.scrollTop = log.scrollHeight; save();
  }
  function bubble() { return el('div', 'lc-m', '<img src="/sal-chat-mark.png" alt="" width="28" height="28"><p></p>'); }

  function card() {
    var k = el('form', 'lc-k', '<div class="lc-who"><i>' + FACE + '</i><div><b>Send this to SAL?</b>Check it over first.</div></div><label>The job<textarea id="lc-job" rows="2" maxlength="400"></textarea></label><label>Timing<input id="lc-timing" maxlength="120"></label><label class="hf">Name<input id="lc-name" maxlength="80" autocomplete="name"></label><label class="hf">Suburb<input id="lc-suburb" maxlength="80"></label><label>Phone<input id="lc-phone" type="tel" maxlength="20" autocomplete="tel"></label><div class="er" role="alert"></div><button>Send to SAL</button><small>We send these details and this chat.</small>');
    k.noValidate = true; k.setAttribute('data-no-track', '');
    ['job', 'suburb', 'name', 'phone', 'timing'].forEach(function (f) { var i = k.querySelector('#lc-' + f); i.value = S.lead[f] || ''; i.oninput = function () { S.lead[f] = i.value; save(); }; });
    k.onsubmit = function (e) { e.preventDefault(); submit(k); };
    return k;
  }

  function submit(k) {
    var er = k.querySelector('.er'), b = k.querySelector('button'), L = S.lead;
    if (!phone(L.phone)) { er.textContent = 'Check the phone number so we can reach you.'; k.querySelector('#lc-phone').focus(); return; }
    if (!L.job.trim()) { er.textContent = 'Add a few words about the job.'; return; }
    b.disabled = true; b.textContent = 'Sending'; er.textContent = '';
    var done = function (t, h) { S.sent = true; S.msgs.push({ r: 'a', t: t, ok: 1, h: h }); draw(); };
    if (!LIVE) return done('Preview only, so nothing was sent. On the live site this goes to SAL by email.', 'That works');
    var f = new FormData();
    f.append('_subject', (S.urgent ? 'URGENT website chat: ' : S.builder ? 'New builder chat: ' : 'New website chat: ') + (L.suburb || 'SAL Roofing'));
    f.append('name', L.name || 'Not given'); f.append('phone', L.phone); f.append('suburb', L.suburb || 'Not given'); f.append('job', L.job); f.append('timing', L.timing || 'Not given'); f.append('urgent', S.urgent ? 'Yes' : 'No');
    if (S.src) f.append('came_from', S.src);
    f.append('chat', S.msgs.map(function (m) { return (m.r === 'u' ? 'Customer: ' : 'SAL: ') + m.t; }).join('\n').slice(-3500));
    fetch(FORM, { method: 'POST', body: f, headers: { Accept: 'application/json' } }).then(function (r) {
      if (!r.ok) throw 0;
      ev('generate_lead', { form_name: 'website_chat' });
      done("We'll be in touch shortly." + (S.urgent ? " If it can't wait, call us now on 0432 910 369." : ''), "Thanks, we've got it");
    }).catch(function () { b.disabled = false; b.textContent = 'Try again'; er.textContent = "That didn't send. Try again, or call 0432 910 369."; });
  }

  function phone(t) { var m = String(t || '').replace(/[\s().-]/g, '').match(/(?:\+?61|0)[23478]\d{8}(?!\d)/); return m ? m[0].replace(/^\+?61/, '0') : ''; }
  /* Fixed safety advice, shown straight away and never written by the AI */
  /* Nothing has been sent until they tap send, so the reply can't promise a call or say we have their details */
  function honest(r, ready) {
    r = r.replace(/(call(?:ing)? you(?: back)?),? (?:right away|straight away|right now|very soon|soon|shortly|asap|immediately|as soon as (?:possible|we can))/gi, '$1');
    if (!ready || (!S.urgent && /\bsend\b/i.test(r))) return r;
    r = (r.match(/[^.?!]+[.?!]*/g) || []).filter(function (x) { return /\?/.test(x) ? !S.urgent : !/\bsend\b/i.test(x) && !/\bwe(['\u2019]ll| will)\b.*\b(call|touch|contact|back)\b|\b(we|i)(['\u2019]ve| have)\b.*\b(noted|got|received|details|request)\b/i.test(x); }).join('').trim();
    return (r ? r + ' ' : '') + 'Check the details below and tap send so we get them.';
  }
  function safety(t) {
    if (/\b(water|rain|leak\w*|drip\w*|wet)\b.{0,45}\b(?!sky )(lights?|light fitting|downlights?|power ?points?|switch|switchboard|ceiling fan)\b|\b(lights?|downlights?|power ?points?|switchboard)\b.{0,25}\b(leaking|dripping|wet)\b/i.test(t) && !/sky ?light/i.test(t)) return "Keep away from the wet light or power point and don't touch it. If you can safely reach the switchboard, turn the power off there. Stay off the roof, then call us. For sparks or a fallen power line, call 000.";
    if (/power ?lines?|live wire|sparks?\b|electric/i.test(t) && !/electrician/i.test(t)) return "Stay well clear of anything electrical and don't touch water near it. If there's a fallen power line or sparks, call 000.";
    if (/(ceiling|roof).{0,25}(sag|bulg|collaps|cav(ed|ing)|fall(en|ing))/i.test(t)) return "Keep everyone out from under that part of the ceiling and stay off the roof. If anyone's hurt or in danger, call 000.";
    if (/pouring|flood|gushing|coming in now|water (is )?(everywhere|coming)|(tree|branch).{0,25}(roof|through|fell|fallen)|(roof|sheet|tile)s?.{0,20}(blown|gone|lifted|ripped|came off|come off)|(ripped|blew|blown|tore|torn|knocked).{0,25}(roof|sheet|tile)|storm damage|hail (damage|storm)/i.test(t)) return "Stay off the roof, even for a quick look. Move what you can away from the water and keep clear of wet lights or power points. Then call us.";
    if (/emergency/i.test(t)) return 'We take emergency calls 24/7. Calling is the fastest way to get help.';
    return '';
  }
  function add(t, w) { S.msgs.push(w ? { r: 'a', t: t, w: 1 } : { r: 'a', t: t }); }

  function say(t) {
    t = t.trim(); if (!t || busy) return;
    if (S.msgs.length === 1) ev('chat_start');
    S.chips = null; S.msgs.push({ r: 'u', t: t });
    var w = safety(t); if (w) { S.urgent = true; if (!S.msgs.some(function (m) { return m.w && m.t === w; })) add(w, 1); }
    busy = true; draw();
    var end = function () { busy = false; draw(); };
    if (S.script || S.msgs.length > 38) return setTimeout(function () { scripted(t).then(end); }, 350);
    fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: S.msgs.filter(function (m) { return !m.w; }).map(function (m) { return { r: m.r, t: m.t }; }) }) })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) {
        for (var f in d.lead) if (d.lead[f]) S.lead[f] = d.lead[f];
        S.urgent = S.urgent || d.urgent; S.builder = S.builder || d.builder; if (S.lead.phone && !S.lead.job) S.lead.job = S.msgs.filter(function (m) { return m.r === 'u'; })[0].t.slice(0, 400);
        /* don't leave these to the AI: a call button for anything urgent, and the send card as soon as we can call them back */
        if (S.urgent && !S.msgs.some(function (m) { return m.w; })) add(safety('emergency'), 1);
        if (S.urgent && S.lead.phone && !S.lead.timing) S.lead.timing = 'Urgent';
        S.ready = S.ready || d.ready || !!(S.lead.phone && (S.urgent || S.lead.name)); add(S.sent ? d.reply : honest(d.reply, S.ready)); end();
      })
      .catch(function () { S.script = true; scripted(t).then(end); });
  }

  /* Scripted backup: no AI needed */
  function places() { return D ? Promise.resolve(D) : fetch('/pc.json').then(function (r) { return r.json(); }).then(function (j) { return (D = j); }).catch(function () { return []; }); }
  function covered(n) { return n === 2010 || n === 2011 || (n >= 2021 && n <= 2036) || (n >= 2224 && n <= 2234) || (n >= 2500 && n <= 2541); }
  /* Follow-up question for each kind of job. "known" skips it when they've already said. */
  var MORE = [
    { on: /skylight|velux/i, known: /leak|new|replac|install/i, q: "New skylight, or one that's playing up?", c: ['New skylight', 'Leaking skylight', 'Replace an old one'] },
    { on: /gutter|downpipe|leaf ?guard/i, known: /guard|replac|new|overflow|leak/i, q: 'What do the gutters need?', c: ['New gutters', 'Gutter guard', 'They overflow', 'Downpipes'] },
    { on: /inspect|report/i, known: /buy|sell|insurance|purchas/i, q: "What's the inspection for?", c: ['Buying a place', 'Selling', 'Insurance', 'Peace of mind'] },
    { on: /leak|drip|stain|water/i, known: /coming in now|when it rains|stain/i, q: 'Is water coming in now, or only when it rains?', c: ['Coming in now', 'Only when it rains', 'Just a stain'] },
    { on: /restor|re-?point|re-?bed|re-?coat|paint/i, q: "What's the roof like now?", c: ['Just looks tired', 'Cracked tiles', 'Some rust', 'Not sure'] },
    { on: /re-?roof|colou?rbond|new .*roof|replac|metal|tile/i, known: /(old|have|existing|got).{0,20}(tile|metal|iron|tin|fibro)|tile to/i, q: "What's on the roof now?", c: ['Tiles', 'Old metal', 'Fibro or asbestos', 'Not sure'] }
  ];
  /* Answers all come from the SAL Roofing website */
  var FAQ = [
    [/\b(real person|human|(ro)?bot|is this ai|are you ai)\b/i, "I'm the automated assistant for SAL Roofing. A real person calls you back."],
    [/\btarp|(get|climb|go|hop|jump)\w* (up|on)\b.{0,20}(roof|there|take|look)|ladder/i, 'Please stay off the roof, even for a quick look or photo. Leave that part to us.'],
    [/asbestos|fibro/i, "If it might be asbestos, leave it alone. Don't drill, clean or walk on it. We'll talk it through when we call."],
    [/insurance (claim|job|work|paper|compan)|\bclaim/i, 'Yes, we can give you the paperwork for an insurance claim.'],
    [/licen[cs]e|insured|\binsurance\b/i, 'Yes, licensed and fully insured. Licence 497621C.'],
    [/warrant|guarantee/i, 'Yes. If our workmanship causes a problem, we come back and fix it. You also get the paperwork for any manufacturer warranty.'],
    [/how long.*(last|colou?rbond)|last (for )?how long/i, 'A Colorbond roof lasts 40 to 70 years with proper care.'],
    [/(price|pricing|\bcost|how much|\brates?\b).*(re-?roof|colou?rbond|new roof|replac|metal|tile|m2|square|metre)|(re-?roof|colou?rbond|new roof).*(price|cost|how much)/i, 'A Colorbond reroof typically runs $80 to $150 per square metre installed, depending on size, pitch and complexity. You get a fixed quote after a free inspection.'],
    [/price|pricing|\bcost|how much|\brates?\b|\bfees?\b|free (quote|inspection)|charge/i, 'The inspection is free, then you get a fixed, itemised quote with no obligation.'],
    [/how (soon|quick|fast|long)|when can you|available|come (today|tomorrow|out)|earliest|lead time|wait/i, "Non-urgent jobs can usually be fitted in within 1 to 2 weeks. If it's an emergency, call 0432 910 369, 24/7."],
    [/\b(hours|open|weekends?)\b/i, 'You can call us 24/7, weekends included.'],
    [/subb|subcontract|own crew|own team/i, 'No subcontractors. The same crew does the job start to finish.'],
    [/review|rating|any good/i, "We're rated 5.0 on Google."],
    [/who (runs|owns)|the owner|the boss/i, 'SAL Roofing is run by owner Sam Longmuir.'],
    [/(do|can) you (do|install|fix|repair|handle|replace|fit|clean).*(roof|leak|gutter|downpipe|skylight|velux|colou?rbond|metal|tile|flashing|ridge|restor|inspect|storm)/i, 'Yes, we can help with that.']
  ];
  var WORKS = /roof|leak|drip|gutter|downpipe|leaf ?guard|skylight|velux|colou?rbond|flashing|ridge|valley|\btiles?\b|sheet|metal|tin\b|storm|hail|branch|tree|inspect|restor|re-?point|re-?bed|ceiling|stain|rust|fascia|new build|burst|flood/i;

  function near(t, P) {
    t = t.toLowerCase().replace(/[^a-z ]/g, '').replace(/^\s*(in|at|its|it is|im in)\s+/, '').trim(); if (t.length < 4 || t.length > 24) return null;
    var best = null, bd = t.length < 7 ? 2 : 3;
    P.forEach(function (p) {
      var n = p[0].toLowerCase(); if (Math.abs(n.length - t.length) > 2 || n[0] !== t[0]) return;
      var a = [], x, y; for (y = 0; y <= n.length; y++) a[y] = y;
      for (x = 1; x <= t.length; x++) { var d = a[0]; a[0] = x; for (y = 1; y <= n.length; y++) { var k = a[y]; a[y] = Math.min(a[y] + 1, a[y - 1] + 1, d + (t[x - 1] === n[y - 1] ? 0 : 1)); d = k; } }
      if (a[n.length] < bd) { bd = a[n.length]; best = p; }
    });
    return best;
  }

  function scripted(t) {
    return places().then(function (P) {
      var L = S.lead, out = [], asked = S.ask, did = S.did || (S.did = {}), chips = null, ph = phone(t);
      var s = ' ' + t.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' ';
      var tile = CHIPS.indexOf(t) > -1, chat = /^\s*(hi|hey|hello|yes|yep|yeah|no|nah|nope|ok|okay|thanks|thank you|cheers)\W*$/i.test(t);
      var question = /\?\s*$/.test(t) || /^\s*(do|can|how|what|are|is|when|where|who|will|could|does)\b/i.test(t);
      var append = function (x) { L.job = (L.job ? L.job.replace(/[.?!\s]+$/, '') + '. ' : '') + x; };
      var place = function (p) { L.suburb = p[0]; out.push(covered(p[1]) ? 'Yes, we work in ' + p[0] + '.' : p[0] + ' is outside our usual area, but we can tell you if we can help when we call.'); };
      if (t === CHIPS[3] || /\b(i'?m|i am|we'?re|we are) (a |an )?(builder|developer|building company)/i.test(t)) { if (!S.builder) out.push('Good to hear from you. We do metal roofing, gutters and flashings on new builds and reroofs.'); S.builder = 1; }
      if (ph) L.phone = ph;

      /* where */
      var hit = null, pc = asked === 'suburb' && !ph ? (t.match(/\b(\d{4})\b/) || [])[1] : '';
      if (asked === 'guess') {
        if (/^\s*(yes|yep|yeah|y|correct|that'?s it)\b/i.test(t)) { place(S.guess); chat = true; } else S.guess = null;
        asked = 'suburb'; if (L.suburb) asked = '';
      }
      if (!L.suburb || asked === 'suburb' || /\bactually\b/i.test(t)) P.forEach(function (p) { if (s.indexOf(' ' + p[0].toLowerCase() + ' ') > -1 && (!hit || p[0].length > hit[0].length)) hit = p; });
      /* they typed just a suburb after we already had one, so it's a change of suburb */
      var moved = false;
      if (L.suburb && !hit && (asked === 'timing' || asked === 'detail')) P.forEach(function (p) { if (s.trim() === p[0].toLowerCase()) { hit = p; moved = true; } });
      if (hit) place(hit);
      else if (pc) { L.suburb = pc; out.push(covered(+pc) ? 'Yes, we work in ' + pc + '.' : pc + ' is outside our usual area, but we can tell you if we can help when we call.'); }
      else if (!L.suburb && !chat && !tile) {
        var m = asked === 'suburb' && !question ? t : (t.match(/\b(?:cover|service)\s+([a-z' ]+)/i) || [])[1];
        if (m && !/^\s*my\b/i.test(m)) { var g = near(m, P); if (g) { S.guess = g; } else if (asked === 'suburb' && !question) { L.suburb = t.slice(0, 80); out.push("We'll check we cover that when we call."); } }
      }

      /* questions */
      var faq = false;
      if (!tile) FAQ.some(function (f) { if (f[0].test(t)) { out.unshift(f[1]); return (faq = true); } });
      if (!faq && !hit && !S.guess && /\b(cover|areas?|service)\b/i.test(t) && question) { faq = true; out.push("We cover the Eastern Suburbs, the Sutherland Shire and the South Coast. If you're outside that, call us and we can tell you."); }
      if (!faq && question && !tile && !hit && !S.guess && !WORKS.test(t)) { faq = true; out.push("I'm not sure on that one, but we can answer it when we call."); }

      /* answers */
      var plain = !tile && !chat && !faq && !(question && asked !== 'job' && asked);
      if (!L.job) { if (!tile && !chat && (WORKS.test(t) || (asked === 'job' && plain && !(hit && t.length < hit[0].length + 6)) || (!asked && plain && !hit && !S.guess && !ph))) L.job = (S.builder ? 'Builder. ' : '') + t; }
      else if (asked === 'detail' && plain && !moved) { append(t); did.detail = 1; }
      else if (asked === 'detail' && chat) did.detail = 1;
      else if (asked === 'plans' && (plain || chat)) { if (/https?:|www\.|\.(com|co|au|ly|me)\b/i.test(t)) append('Plans: ' + t); else append('No plans link yet'); did.plans = 1; }
      else if (asked === 'timing' && (plain || chat) && !moved) { if (!chat) L.timing = t.slice(0, 80); did.timing = 1; }
      else if (asked === 'name' && plain && !ph) L.name = t.replace(/^(i'm|im|my name is|it's|its|this is|name is)\s+/i, '').slice(0, 80);
      if (ph) {
        var rest = t.replace(/[+(\d][\d\s().-]{7,}/, '|').split('|').map(function (x) { return x.replace(/^[\s,.:;-]+|[\s,.:;-]+$/g, ''); }).filter(Boolean), segs = rest.join(',').split(/[,.?!]/).map(function (x) { return x.replace(/^\s*(i'm|im|my name is|it's|its|this is|name is)\s+/i, '').trim(); });
        if (!L.name && asked !== 'job') segs.forEach(function (nm) { if (!L.name && /^[a-z'-]+( [a-z'-]+){0,2}$/i.test(nm) && !WORKS.test(nm) && !/^(call|my|number|phone|on|yes|ok|okay|sure|hi|hey|the|it|this|next|asap|as|after|before|any|best|morning|arvo|afternoon|weekend)\w*\b/i.test(nm)) L.name = nm; });
        var when = (t.match(/\b((?:after|before|between|around|from)\s+\d[^,.?!]*|any ?time|mornings?|afternoons?|arvos?|evenings?|weekends?)/i) || [])[1];
        if (when) L.timing = (L.timing ? L.timing + '. ' : '') + 'Call ' + when.toLowerCase();
      }

      /* what's next */
      var more = null; if (L.job && !S.builder) MORE.some(function (f) { return f.on.test(L.job) ? (more = f) : false; });
      if (more && more.known && more.known.test(L.job)) more = null;
      if (S.urgent) { did.detail = did.timing = did.plans = 1; L.timing = L.timing || 'Urgent'; }
      if (!S.builder) did.plans = 1; if (!S.builder && !more) did.detail = 1;
      var next = S.guess && !L.suburb ? 'guess' : !L.job ? 'job' : !did.detail ? 'detail' : !L.suburb ? 'suburb' : !did.plans ? 'plans' : !did.timing ? 'timing' : !L.name ? 'name' : !L.phone ? 'phone' : '';
      var q = '';
      if (S.sent) { next = ''; q = 'We have your details. For anything else, call 0432 910 369.'; }
      else if (next === 'guess') { q = 'Did you mean ' + S.guess[0] + '?'; chips = ['Yes', 'No']; }
      else if (next === 'job') { q = S.builder ? "What's the project?" : S.urgent ? "What's happening?" : "What's the job?"; chips = S.builder ? ['New build', 'Reroof', 'Extension', 'Something else'] : S.urgent ? ['Water coming in now', 'Storm damage', 'Tree on the roof', 'Roof sheets lifted'] : ['New Colorbond roof', 'Leak repair', 'Gutters', 'Skylight', 'Roof inspection']; }
      else if (next === 'detail') { q = S.builder ? 'What stage is it at?' : more.q; chips = S.builder ? ['Pricing from plans', 'Frame going up', 'Ready for the roof', 'Ready for gutters'] : more.c; }
      else if (next === 'suburb') q = S.builder ? 'What suburb is the site in?' : 'What suburb is it in?';
      else if (next === 'plans') { q = 'Got a link to the plans? Paste it here.'; chips = ['No link yet']; }
      else if (next === 'timing') { q = S.builder ? 'When do you need us on site?' : 'How soon do you need it done?'; chips = S.builder ? ['Within a month', '1 to 3 months', '3 months or more', 'Just pricing'] : ['As soon as possible', 'This week', 'Next few weeks', 'Just getting a quote']; }
      else if (next === 'name') q = S.builder ? "What's your name and company?" : "What's your name?";
      else if (next === 'phone') { if (asked === 'phone' && !chat && !faq) out.push("That number doesn't look right."); q = S.urgent ? "What's the best number to call you on?" : "What's the best number, and when's a good time to call?"; }
      else q = 'Check the details below and tap send.';
      if (L.suburb) S.guess = null;
      S.ask = next; S.chips = chips; if (!next && !S.sent) S.ready = true;
      add(out.concat(q).join(' '));
    });
  }

  form.onsubmit = function (e) { e.preventDefault(); if (busy) return; var t = inp.value; inp.value = ''; say(t); };
  function hash() { if (location.hash === '#chat') open(); }
  window.addEventListener('hashchange', hash); hash();
})();
