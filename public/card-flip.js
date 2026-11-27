/*!
 * Supersonic Mails: card flip signup form
 * Popup:   <script src="/card-flip.js" defer></script>
 * Inline:  <supersonic-card-flip></supersonic-card-flip>  (the popup stays off on that page)
 * Reopen:  add data-card-flip-open to any button or link
 */
(function () {
  'use strict';
  if (window.SupersonicCardFlip) return;

  // Assets load from wherever this script is served, so it works on localhost,
  // previews and the live site alike.
  var BASE = 'https://www.supersonicmails.com';
  try { if (document.currentScript && document.currentScript.src) BASE = new URL(document.currentScript.src).origin; } catch (e) { /* keep default */ }

  /* ------------------------------------------------------------------ *
   *  SETTINGS: everything you are likely to change is in this block
   * ------------------------------------------------------------------ */
  var CONFIG = {
    // Our own Next.js route (src/app/api/subscribe) adds the subscriber via the MailerLite API.
    // MailerLite's public form URL answers 403 to anything but its own embed, so it can't be used here.
    endpoint: BASE + '/api/subscribe',

    // TESTING: true = popup opens on every page load, even after closing it or signing up.
    // Set back to false before launch so visitors aren't shown it again and again.
    testing: true,

    popupDelay: 5000,   // milliseconds before the popup opens
    hideDays: 7,        // days to stay hidden after someone closes it
    skipPaths: [], // regexes for pages where the popup never opens on its own, e.g. /^\/dfy(\/|$)/

    logo: BASE + '/designs/header.png',
    font: BASE + '/fonts/clash/ClashDisplay-Semibold.otf',
    privacyUrl: BASE + '/privacy-policy',

    text: {
      title: 'Pick 2 Cards',
      subtitle: 'Flip any two to unlock your free gifts',
      wonSubtitle: 'Congratulations! Both gifts are yours',
      claim: 'Claim My Gifts',
      emailTitle: 'Where should we send them?',
      emailSubtitle: 'Enter your email to claim both gifts',
      placeholder: 'you@yourstore.com',
      submit: 'Send My Gifts',
      sending: 'Sending\u2026',
      consent: 'By signing up you agree to get emails from Supersonic Mails. Unsubscribe anytime.',
      doneTitle: 'Check your inbox',
      doneBody: 'Both gifts are on their way to {email}.',
      doneButton: 'Done'
    },

    // First card they flip shows the first gift, second card shows the second.
    gifts: [
      { icon: 'course', label: 'Free Email & Retention Marketing Course' },
      { icon: 'swipe', label: '200 Email Swipe File' }
    ]
  };

  var CARDS = 9;
  var STORE = 'sm_card_flip';

  var ICONS = {
    course:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="8" width="40" height="27" rx="5" fill="#fff"/>' +
      '<rect x="8" y="12" width="32" height="19" rx="2.5" fill="#0b1440"/>' +
      '<path d="M20.5 16.6v9.8a.9.9 0 0 0 1.4.75l7.6-4.9a.9.9 0 0 0 0-1.5l-7.6-4.9a.9.9 0 0 0-1.4.75z" fill="#fff"/>' +
      '<path d="M8 41h32" stroke="#fff" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M8 41h13" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="41" r="3.2" fill="#fff"/></svg>',
    swipe:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="12" y="4" width="24" height="10" rx="3" fill="#fff" fill-opacity=".35"/>' +
      '<rect x="8" y="9" width="32" height="12" rx="3.5" fill="#fff" fill-opacity=".6"/>' +
      '<rect x="4" y="15" width="40" height="28" rx="5" fill="#fff"/>' +
      '<path d="M8.5 20.5 22 31.2a3.2 3.2 0 0 0 4 0l13.5-10.7" fill="none" stroke="#0b1440" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  var SPARK = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0c.5 3 2 4.5 5 5-3 .5-4.5 2-5 5-.5-3-2-4.5-5-5 3-.5 4.5-2 5-5z"/></svg>';
  var CORNERS = '<i class="c tl">' + SPARK + '</i><i class="c tr">' + SPARK + '</i><i class="c bl">' + SPARK + '</i><i class="c br">' + SPARK + '</i>';

  var CSS = [
    ':host{all:initial;display:block;--ink:#fff;--muted:#a7adbe;--bg:#00020f;--blue:#3362ff;--sky:#7896ff;--line:rgba(120,150,255,.22);',
    'font-family:"DM Sans","Inter Display",Inter,system-ui,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased}',
    ':host([hidden]){display:none}',
    '*,*:before,*:after{box-sizing:border-box}',
    'button,input{font:inherit;color:inherit;margin:0}',
    '[hidden]{display:none!important}',

    /* popup shell */
    '.overlay{display:contents}',
    ':host([mode=popup]) .overlay{position:fixed;inset:0;z-index:2147483000;display:flex;overflow-y:auto;overscroll-behavior:contain;',
    'padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom));background:rgba(0,2,15,.82);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);animation:fade .25s ease both}',
    ':host([mode=popup]) .panel{animation:rise .45s cubic-bezier(.22,1,.36,1) both}',

    /* panel */
    '.panel{position:relative;width:100%;max-width:420px;margin:auto;border-radius:24px;overflow:hidden;text-align:center;outline:none;',
    'background:linear-gradient(rgba(120,150,255,.055) 1px,transparent 1px) 0 0/34px 34px,linear-gradient(90deg,rgba(120,150,255,.055) 1px,transparent 1px) 0 0/34px 34px,',
    'radial-gradient(120% 60% at 50% 0,rgba(51,98,255,.34),transparent 70%),linear-gradient(180deg,#141b3b,#080b1e);',
    'box-shadow:0 0 0 1px rgba(120,150,255,.2),0 30px 80px -30px rgba(0,0,0,.95),0 0 90px -30px rgba(51,98,255,.6)}',
    '.airmail{height:10px;background:repeating-linear-gradient(115deg,var(--blue) 0 18px,transparent 18px 28px,#fff 28px 46px,transparent 46px 56px)}',
    '.body{padding:14px 18px 18px}',
    '.logo{display:block;height:46px;width:auto;margin:0 auto 8px}',
    '.close{position:absolute;top:18px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:none;color:var(--muted);cursor:pointer;display:grid;place-items:center;z-index:2}',
    '.close svg{width:18px;height:18px}.close:hover{color:#fff}',
    ':host(:not([mode=popup])) .close{display:none}',
    'h2{margin:0;font-family:"Clash Display","DM Sans",sans-serif;font-weight:600;font-size:34px;line-height:1.05;letter-spacing:-.01em;text-wrap:balance}',
    '.sub{margin:6px 0 14px;font-size:15px;line-height:1.35;font-weight:500;color:#cfd6ee;text-wrap:balance}',

    /* grid */
    '.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;width:100%;margin:0 auto;max-width:360px;perspective:900px}',
    ':host([mode=popup]) .grid{max-width:clamp(210px,calc((100dvh - 300px)/1.2),360px)}',
    '.card{position:relative;aspect-ratio:5/6;padding:0;border:0;background:none;cursor:pointer;container-type:inline-size;-webkit-tap-highlight-color:transparent;touch-action:manipulation;border-radius:12px}',
    '.inner{position:absolute;inset:0;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transition:transform .6s cubic-bezier(.3,1.3,.5,1)}',
    '.card:hover:not(:disabled) .inner{transform:translateY(-3px)}',
    '.card:active:not(:disabled) .inner{transform:scale(.97)}',
    '.card.on .inner{transform:rotateY(180deg)}',
    '.face{position:absolute;inset:0;border-radius:12px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center}',
    '.face:before{content:"";position:absolute;inset:4px;border-radius:9px;border:1px solid;pointer-events:none}',
    '.back{background:linear-gradient(160deg,#22306b,#0d1437);box-shadow:inset 0 0 0 1.5px var(--sky)}',
    '.back:before{border-color:rgba(120,150,255,.45)}',
    '.mark{width:56%;aspect-ratio:470/480;background-repeat:no-repeat;background-size:362.3% auto;background-position:9.08% 25.5%;',
    /* the wordmark "S" sits under the rocket, so cut that corner out of the crop */
    'clip-path:polygon(0 0,100% 0,100% 32%,88% 32%,88% 100%,0 100%)}',
    '.front{transform:rotateY(180deg);padding:7%;gap:4cqw;background:radial-gradient(110% 80% at 50% 0,#6f90ff,transparent 70%),linear-gradient(180deg,#3362ff,#1734b8);box-shadow:inset 0 0 0 1.5px #b9c8ff,0 8px 26px -6px rgba(51,98,255,.8)}',
    '.front:before{border-color:rgba(255,255,255,.45)}',
    '.front svg{display:block}.front>.ico{width:34cqw;height:34cqw}',
    '.front>.ico svg{width:100%;height:100%}',
    '.lbl{font-size:clamp(10px,10.6cqw,13px);line-height:1.15;font-weight:700;color:#fff;text-wrap:balance}',
    '.c{position:absolute;width:7px;height:7px;line-height:0}.c svg{width:100%;height:100%;fill:currentColor}',
    '.back .c{color:var(--sky)}.front .c{color:#fff}',
    '.tl{top:8px;left:8px}.tr{top:8px;right:8px}.bl{bottom:8px;left:8px}.br{bottom:8px;right:8px}',
    '.grid.idle .card:nth-child(1) .back{animation:wig 5.4s 1s infinite}.grid.idle .card:nth-child(5) .back{animation:wig 5.4s 2.8s infinite}.grid.idle .card:nth-child(9) .back{animation:wig 5.4s 4.6s infinite}',
    '.grid.won .card:not(.on){opacity:.28;filter:grayscale(1);cursor:default}',
    '.card{transition:opacity .4s,filter .4s}.card:disabled{cursor:default}',

    /* buttons */
    '.btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;margin-top:14px;padding:12px 20px;border:0;border-radius:999px;cursor:pointer;font-weight:700;font-size:17px;',
    'background:linear-gradient(180deg,#4a75ff,#2a52ea);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 8px 28px -6px rgba(51,98,255,.7);transition:transform .2s,background .3s,color .3s,box-shadow .3s}',
    '.btn:hover:not(:disabled){transform:translateY(-1px)}',
    '.btn:disabled{background:rgba(120,150,255,.12);color:#a3acc8;box-shadow:inset 0 0 0 1px var(--line);cursor:default}',
    '.btn.pop{animation:pop .5s cubic-bezier(.3,1.6,.5,1)}',
    '.count{margin:11px 0 0;font-size:14px;color:#cfd6ee}',
    '.count b{display:inline-block;min-width:42px;margin:0 3px;padding:3px 9px;border-radius:8px;background:var(--blue);color:#fff;font-weight:700;font-variant-numeric:tabular-nums}',
    ':is(button,input,a):focus-visible{outline:2.5px solid #fff;outline-offset:2px}',

    /* email step */
    '.prizes{display:grid;gap:9px;margin:0 0 4px;padding:0;list-style:none;text-align:left}',
    '.prizes li{display:flex;align-items:center;gap:13px;padding:12px 14px;border-radius:14px;background:linear-gradient(100deg,#3362ff,#1c3bc4);box-shadow:inset 0 0 0 1px rgba(185,200,255,.5);font-weight:700;font-size:15px;line-height:1.25}',
    '.prizes svg{width:34px;height:34px;flex:none;display:block}',
    'label{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}',
    'input{display:block;width:100%;height:54px;margin-top:14px;padding:0 20px;border-radius:999px;border:1.5px solid var(--line);background:rgba(0,2,15,.7);color:#fff;font-size:16px}',
    'input::placeholder{color:#8e97b5;opacity:1}',
    'input[aria-invalid=true]{border-color:#ff8f9c}',
    '.err{margin:9px 0 0;font-size:14px;line-height:1.35;color:#ffb0b9}',
    '.fine{margin:13px 0 0;font-size:12px;line-height:1.45;color:var(--muted)}.fine a{color:inherit}',
    '.trap{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}',
    '.tick{width:76px;height:76px;margin:12px auto 16px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#4a75ff,#2a52ea);box-shadow:0 0 50px -6px var(--blue);animation:pop .6s cubic-bezier(.3,1.6,.5,1)}',
    '.tick svg{width:38px;height:38px}',
    '.mail{color:#fff;font-weight:700;overflow-wrap:anywhere}',
    '.step{animation:rise .4s cubic-bezier(.22,1,.36,1) both}.step:focus{outline:none}',
    '.confetti{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}',
    '.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}',

    '@keyframes fade{from{opacity:0}}',
    '@keyframes rise{from{opacity:0;transform:translateY(18px)}}',
    '@keyframes pop{0%{transform:scale(.86)}60%{transform:scale(1.04)}}',
    '@keyframes wig{0%,14%,100%{transform:none}3%,9%{transform:rotate(-4deg)}6%,12%{transform:rotate(4deg)}}',
    '@media(max-width:380px){h2{font-size:30px}.body{padding:12px 14px 16px}.logo{height:40px}}',
    '@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition-duration:.01ms!important}}'
  ].join('');

  var reduced = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  function read() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
  function write(o) { try { localStorage.setItem(STORE, JSON.stringify(o)); } catch (e) { /* private mode */ } }
  // First human-readable message anywhere in MailerLite's error payload.
  function firstError(j) {
    var found = '';
    (function walk(v) {
      if (found || v == null) return;
      if (typeof v === 'string') { found = v; return; }
      if (typeof v === 'object') for (var k in v) walk(v[k]);
    })(j && (j.errors || j.message || j.error));
    return found;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  // Fonts must be declared on the page itself (shadow DOM can't register them).
  function fonts() {
    if (document.getElementById('sm-card-flip-fonts')) return;
    var s = document.createElement('style');
    s.id = 'sm-card-flip-fonts';
    s.textContent = '@font-face{font-family:"Clash Display";font-weight:600;font-display:swap;src:url(' + CONFIG.font + ') format("opentype")}';
    document.head.appendChild(s);
  }

  class CardFlip extends HTMLElement {
    connectedCallback() {
      if (this.root) return;
      fonts();
      this.root = this.attachShadow({ mode: 'open' });
      this.picked = 0;
      this.render();
    }

    disconnectedCallback() {
      if (this.isOpen) this.close(false);
    }

    get popup() { return this.getAttribute('mode') === 'popup'; }
    $(s) { return this.root.querySelector(s); }

    render() {
      var t = CONFIG.text, cards = '';
      for (var i = 1; i <= CARDS; i++) {
        cards += '<button type="button" class="card" aria-label="Card ' + i + ' of ' + CARDS + ', face down"><span class="inner">' +
          '<span class="face back">' + CORNERS + '<span class="mark"></span></span><span class="face front"></span></span></button>';
      }
      this.root.innerHTML = '<style>' + CSS + '</style><div class="overlay"><div class="panel" tabindex="-1" ' +
        (this.popup ? 'role="dialog" aria-modal="true" ' : 'role="region" ') + 'aria-label="' + esc(t.title) + '">' +
        '<div class="airmail"></div>' +
        '<button type="button" class="close" aria-label="Close"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 3l12 12M15 3 3 15"/></svg></button>' +
        '<div class="body"><img class="logo" alt="Supersonic Mails" width="136" height="46" src="' + esc(CONFIG.logo) + '">' +
        '<div class="step s1"><h2>' + esc(t.title) + '</h2><p class="sub">' + esc(t.subtitle) + '</p>' +
        '<div class="grid idle">' + cards + '</div>' +
        '<button type="button" class="btn claim" disabled></button>' +
        '<p class="count">You\u2019ve unlocked <b></b> gifts</p></div>' +
        '<div class="step s2" tabindex="-1" hidden></div></div>' +
        '<canvas class="confetti"></canvas><div class="sr" aria-live="polite"></div></div></div>';

      var self = this;
      this.root.querySelectorAll('.mark').forEach(function (m) { m.style.backgroundImage = 'url("' + CONFIG.logo + '")'; });
      this.root.querySelectorAll('.card').forEach(function (c) { c.addEventListener('click', function () { self.flip(c); }); });
      this.$('.claim').addEventListener('click', function () { self.emailStep(); });
      this.$('.close').addEventListener('click', function () { self.close(true); });
      this.$('.overlay').addEventListener('click', function (e) { if (self.popup && e.target === self.$('.overlay')) self.close(true); });
      this.root.addEventListener('keydown', function (e) { self.keys(e); });
      this.count();
    }

    say(m) { this.$('.sr').textContent = m; }

    count() {
      var left = CONFIG.gifts.length - this.picked;
      this.$('.count b').textContent = this.picked + '/' + CONFIG.gifts.length;
      if (left) this.$('.claim').textContent = 'Flip ' + left + ' More Card' + (left > 1 ? 's' : '');
    }

    flip(card) {
      if (this.picked >= CONFIG.gifts.length || card.classList.contains('on')) return;
      var gift = CONFIG.gifts[this.picked++], self = this;
      this.$('.grid').classList.remove('idle');
      card.querySelector('.front').innerHTML = CORNERS + '<span class="ico">' + ICONS[gift.icon] + '</span><span class="lbl">' + esc(gift.label) + '</span>';
      card.classList.add('on');
      card.setAttribute('aria-label', 'Unlocked: ' + gift.label);
      this.say('Unlocked: ' + gift.label);
      this.count();
      this.emit('flip', { gift: gift.label });
      if (this.picked === CONFIG.gifts.length) setTimeout(function () { self.win(); }, reduced() ? 0 : 650);
    }

    win() {
      this.$('.grid').classList.add('won');
      this.root.querySelectorAll('.card').forEach(function (c) { c.disabled = true; });
      this.$('.s1 .sub').textContent = CONFIG.text.wonSubtitle + ' \uD83C\uDF89';
      var b = this.$('.claim');
      b.disabled = false;
      b.textContent = '\uD83C\uDF81 ' + CONFIG.text.claim;
      b.classList.add('pop');
      b.focus({ preventScroll: true });
      b.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
      this.say(CONFIG.text.wonSubtitle);
      this.confetti();
    }

    emailStep() {
      var t = CONFIG.text, self = this, s = this.$('.s2');
      s.innerHTML = '<h2>' + esc(t.emailTitle) + '</h2><p class="sub">' + esc(t.emailSubtitle) + '</p><ul class="prizes">' +
        CONFIG.gifts.map(function (g) { return '<li>' + ICONS[g.icon] + '<span>' + esc(g.label) + '</span></li>'; }).join('') +
        '</ul><form novalidate><label for="sm-email">Email address</label>' +
        '<input id="sm-email" name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" required aria-describedby="sm-err" placeholder="' + esc(t.placeholder) + '">' +
        '<span class="trap" aria-hidden="true"><input name="company_site" tabindex="-1" autocomplete="off"></span>' +
        '<p class="err" id="sm-err" role="alert" hidden></p>' +
        '<button type="submit" class="btn">' + esc(t.submit) + '</button></form>' +
        '<p class="fine">' + esc(t.consent) + ' <a href="' + esc(CONFIG.privacyUrl) + '" target="_blank" rel="noopener">Privacy Policy</a></p>';
      this.$('.s1').hidden = true;
      s.hidden = false;
      s.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); self.submit(); });
      var input = s.querySelector('#sm-email');
      input.addEventListener('input', function () { self.$('.err').hidden = true; input.removeAttribute('aria-invalid'); });
      input.focus({ preventScroll: true });
      this.emit('claim');
    }

    fail(msg) {
      var e = this.$('.err'), i = this.$('#sm-email');
      e.textContent = msg; e.hidden = false;
      i.setAttribute('aria-invalid', 'true'); i.focus();
    }

    async submit() {
      if (this.busy) return;
      var t = CONFIG.text, i = this.$('#sm-email'), b = this.$('.s2 .btn'), email = i.value.trim();
      this.$('.err').hidden = true; i.removeAttribute('aria-invalid');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return this.fail('Enter a valid email address, like you@yourstore.com.');
      if (this.$('[name=company_site]').value) return this.done(email); // bots fill this hidden field

      this.busy = true; b.disabled = true; b.textContent = t.sending;
      var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, 15000);
      try {
        var r = await fetch(CONFIG.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email, source: 'card-flip' }),
          signal: ctl.signal
        });
        var raw = await r.text(), j = {};
        try { j = JSON.parse(raw); } catch (e) { /* not JSON */ }
        if (r.ok && j.ok) return this.done(email);
        // Keep the real reason visible in DevTools so failures can be diagnosed.
        console.warn('[card-flip] signup failed', r.status, raw);
        this.fail(r.status === 429 ? 'Too many tries. Wait a minute, then try again.' : firstError(j) || 'We couldn\u2019t sign you up. Please try again.');
      } catch (e) {
        this.fail('We couldn\u2019t reach the server. Check your connection and try again.');
      } finally {
        clearTimeout(timer);
        this.busy = false;
        if (b.isConnected) { b.disabled = false; b.textContent = t.submit; }
      }
    }

    done(email) {
      var t = CONFIG.text, self = this, s = this.$('.s2');
      write({ done: true });
      s.innerHTML = '<div class="tick"><svg viewBox="0 0 38 38" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 20l7 7 14-16"/></svg></div>' +
        '<h2>' + esc(t.doneTitle) + '</h2><p class="sub">' +
        esc(t.doneBody).replace('{email}', function () { return '<span class="mail">' + esc(email) + '</span>'; }) + '</p>' +
        (this.popup ? '<button type="button" class="btn">' + esc(t.doneButton) + '</button>' : '');
      var b = s.querySelector('.btn');
      if (b) b.addEventListener('click', function () { self.close(false); });
      s.focus({ preventScroll: true });
      this.say(t.doneTitle + '. ' + t.doneBody.replace('{email}', function () { return email; }));
      this.emit('signup');
      this.confetti();
    }

    /* popup behaviour */
    open() {
      if (!this.popup || this.isOpen) return;
      this.isOpen = true;
      this.last = document.activeElement;
      this.hidden = false;
      this.overflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      this.$('.panel').focus({ preventScroll: true });
      this.emit('open');
    }

    close(remember) {
      if (!this.popup || !this.isOpen) return;
      this.isOpen = false;
      this.hidden = true;
      document.documentElement.style.overflow = this.overflow || '';
      if (remember && !read().done) write({ closed: Date.now() });
      if (this.last && this.last.focus) this.last.focus({ preventScroll: true });
      this.emit('close');
    }

    keys(e) {
      if (!this.popup || !this.isOpen) return;
      if (e.key === 'Escape') { e.stopPropagation(); return this.close(true); }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(this.root.querySelectorAll('button:not(:disabled),input,a[href]'), function (n) {
        return n.tabIndex >= 0 && n.getClientRects().length;
      });
      if (!f.length) return;
      var a = this.root.activeElement, first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (a === first || f.indexOf(a) < 0)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
    }

    emit(type, detail) {
      // GA4 events: card_flip_open, card_flip_flip, card_flip_claim, card_flip_signup, card_flip_close
      if (typeof window.gtag === 'function') window.gtag('event', 'card_flip_' + type, detail && detail.gift ? { gift: detail.gift } : {});
      this.dispatchEvent(new CustomEvent('card-flip-' + type, { bubbles: true, composed: true, detail: detail || {} }));
    }

    confetti() {
      if (reduced()) return;
      var c = this.$('.confetti'), x = c.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = c.clientWidth, h = c.clientHeight, colors = ['#3362ff', '#7896ff', '#ffffff', '#ffd166', '#9ef0c0'], p = [], start = performance.now(), prev = start;
      c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (var i = 0; i < 110; i++) {
        var side = i % 2;
        p.push({ x: side ? w : 0, y: h * .35, vx: (side ? -1 : 1) * (60 + Math.random() * 340), vy: -(180 + Math.random() * 420), r: Math.random() * 6.3, vr: (Math.random() - .5) * 12, s: 5 + Math.random() * 6, c: colors[i % colors.length] });
      }
      cancelAnimationFrame(this.raf);
      var self = this;
      (function frame(now) {
        var dt = Math.min(.04, (now - prev) / 1000); prev = now;
        x.clearRect(0, 0, w, h);
        var age = (now - start) / 1000;
        p.forEach(function (q) {
          q.vy += 760 * dt; q.vx *= 1 - .9 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.vr * dt;
          x.save(); x.globalAlpha = Math.max(0, Math.min(1, 2.8 - age)); x.translate(q.x, q.y); x.rotate(q.r);
          x.fillStyle = q.c; x.fillRect(-q.s / 2, -q.s / 4, q.s, q.s / 2); x.restore();
        });
        if (age < 2.8 && self.isConnected) self.raf = requestAnimationFrame(frame); else x.clearRect(0, 0, w, h);
      })(start);
    }
  }

  customElements.define('supersonic-card-flip', CardFlip);

  var pop;
  function getPopup() {
    if (!pop || !pop.isConnected) {
      pop = document.createElement('supersonic-card-flip');
      pop.setAttribute('mode', 'popup');
      pop.hidden = true;
      document.body.appendChild(pop);
    }
    return pop;
  }

  window.SupersonicCardFlip = { open: function () { getPopup().open(); }, close: function () { if (pop) pop.close(true); }, config: CONFIG };

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-card-flip-open]');
    if (el) { e.preventDefault(); getPopup().open(); }
  });

  function skipped() {
    return CONFIG.skipPaths.some(function (re) { return re.test(location.pathname); });
  }

  function auto() {
    setTimeout(function () {
      var s = read();
      if (!CONFIG.testing && (s.done || (s.closed && Date.now() - s.closed < CONFIG.hideDays * 864e5))) return;
      if (skipped()) return; // checked when the timer fires, so client-side navigation is respected
      if (document.querySelector('supersonic-card-flip:not([mode=popup])')) return;
      getPopup().open();
    }, CONFIG.popupDelay);
  }
  if (document.body) auto(); else document.addEventListener('DOMContentLoaded', auto);
})();
