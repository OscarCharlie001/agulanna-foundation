/* Agulanna Impact Foundation — site script
   Base: Obinna's Claude Code design. Integrated: mailto forms,
   verified metrics, timeline progress, accessible motion. No dependencies. */
(function () {
  'use strict';

  var EMAIL = 'info@agulannafoundation.org';
  var LANGS = ['en', 'ig', 'yo', 'ha', 'pcm'];
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var currentLang = 'en';

  // ── UI STRINGS (dynamic text, all five languages) ──
  var UI = {
    copied: {en: 'Copied', ig: 'Edetuola', yo: 'A ti ṣàdàkọ', ha: 'An kwafi', pcm: 'E don copy'},
    copyFail: {en: 'Please copy it manually', ig: 'Biko detuo ya n\'onwe gị', yo: 'Jọ̀wọ́ ṣàdàkọ rẹ̀ fúnra rẹ', ha: 'Don Allah ka kwafa da kanka', pcm: 'Abeg copy am yourself'},
    mailOpened: {
      en: 'Your email app should now open with your message ready to send to ' + EMAIL + '.',
      ig: 'Ngwa email gị kwesịrị imeghe ugbu a, ozi gị adịla njikere iziga na ' + EMAIL + '.',
      yo: 'Áàpù ímeèlì rẹ yẹ kí ó ṣí báyìí, ifiranṣẹ́ rẹ sì ti ṣetán láti fi ránṣẹ́ sí ' + EMAIL + '.',
      ha: 'Manhajar imel ɗinka ya kamata ta buɗe yanzu, sakonka a shirye don aikawa zuwa ' + EMAIL + '.',
      pcm: 'Your email app suppose open now, your message don ready to send to ' + EMAIL + '.'
    },
    noMail: {
      en: 'Nothing opened? Copy your message and email it to us.',
      ig: 'Ọ dịghị ihe meghere? Detuo ozi gị ma zitere anyị ya.',
      yo: 'Kò sí nǹkan tó ṣí? Ṣàdàkọ ifiranṣẹ́ rẹ kí o fi ránṣẹ́ sí wa.',
      ha: 'Babu abin da ya buɗe? Kwafi sakonka ka aiko mana.',
      pcm: 'Nothing open? Copy your message and email am give us.'
    },
    copyMsg: {en: 'Copy message', ig: 'Detuo ozi', yo: 'Ṣàdàkọ ifiranṣẹ́', ha: 'Kwafi sako', pcm: 'Copy message'},
    copyEmail: {en: 'Copy email address', ig: 'Detuo adreesị email', yo: 'Ṣàdàkọ àdírẹ́sì ímeèlì', ha: 'Kwafi adireshin imel', pcm: 'Copy email address'}
  };
  function t(key) { var d = UI[key]; return (d && (d[currentLang] || d.en)) || ''; }
  function i18n(el, key) {
    var d = UI[key];
    LANGS.forEach(function (l) { el.setAttribute('data-' + l, d[l] || d.en); });
    el.textContent = d[currentLang] || d.en;
    return el;
  }

  // ── LANGUAGE SWITCHER ──
  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = 'en';
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('.lang-switcher button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;
      el.innerHTML = el.getAttribute('data-' + lang) || el.getAttribute('data-en');
    });
    document.querySelectorAll('[data-ph-en]').forEach(function (el) {
      var ph = el.getAttribute('data-ph-' + lang) || el.getAttribute('data-ph-en');
      el.placeholder = ph;
      el.setAttribute('aria-label', ph);
    });
    updateDonateImpact(false);
    try { localStorage.setItem('af-lang', lang); } catch (e) { /* private mode */ }
  }
  document.querySelectorAll('.lang-switcher button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  // ── DONATE AMOUNT (Claude Code copy, unchanged) ──
  var impactText = {
  '₦5,000': {en:'₦5,000 buys a student\'s textbooks for one semester.',ig:'₦5,000 na-azụ akwụkwọ nke ụmụ akwụkwọ maka otu semester.',yo:'₦5,000 ń ra àwọn ìwé akẹ́kọ̀ọ́ fún ìdajì ọdún kan.',ha:'₦5,000 yana sayen litattafan ɗalibi na semester ɗaya.',pcm:'₦5,000 fit buy one student textbooks for one semester.'},
  '₦10,000': {en:'₦10,000 funds one week of a student\'s university accommodation.',ig:'₦10,000 na-akwado otu izu nke obibi mahadum.',yo:'₦10,000 ń san ọ̀sẹ̀ kan gbígbé akẹ́kọ̀ọ́ yunifásítì.',ha:'₦10,000 yana ba da damar sati ɗaya na mazaunin ɗalibin jami\'a.',pcm:'₦10,000 fit fund one week of a student university accommodation.'},
  '₦25,000': {en:'₦25,000 covers one month of a vocational trainee\'s full programme.',ig:'₦25,000 na-akụcha otu ọnwa nke mmemme zuru oke nke onye na-amụ ọrụ.',yo:'₦25,000 ń bọ̀ oṣù kan ti ètò àkọ́kọ́ ti akẹ́kọ̀ọ́ iṣẹ́ ọwọ́ kan.',ha:'₦25,000 ya rufe wata ɗaya na cikakken shirye-shiryen mai horar da sana\'a.',pcm:'₦25,000 fit cover one month of a vocational trainee full programme.'},
  '₦50,000': {en:'₦50,000 pays one semester\'s tuition for a university student in need.',ig:'₦50,000 na-akwụ ụgwọ nke otu semester nke ụmụ akwụkwọ mahadum dị n\'mkpa.',yo:'₦50,000 ń san owó iwe-ẹ̀kọ́ semester ọ̀kan fún akẹ́kọ̀ọ́ yunifásítì tó nílò.',ha:'₦50,000 yana biya kuɗin semester ɗaya ga ɗalibin jami\'a mai bukata.',pcm:'₦50,000 fit pay one semester tuition for one university student wey need help.'}
};
  var selectedAmount = '₦10,000';
  function updateDonateImpact(animate) {
    var el = document.getElementById('donateImpact');
    if (!el) return;
    var data = impactText[selectedAmount];
    if (!data) return;
    var html = '<strong>' + (data[currentLang] || data.en) + '</strong>';
    if (!animate || reduceMotion) { el.innerHTML = html; return; }
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    setTimeout(function () {
      el.innerHTML = html;
      el.style.transition = 'opacity .35s ease, transform .35s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 180);
  }
  document.querySelectorAll('.amount-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectedAmount = btn.getAttribute('data-amount');
      document.querySelectorAll('.amount-btn').forEach(function (b) {
        b.classList.remove('active'); b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active'); btn.setAttribute('aria-pressed', 'true');
      updateDonateImpact(true);
      updateBankRequest();
    });
  });

  function bankDetailsMailto(amount) {
    var subject = 'Donation – Request for Bank Details';
    var body = 'Please send the Agulanna Impact Foundation\'s official bank account details for my donation.\n\n' +
      'Donor name: \n' +
      'Amount: ' + amount + '\n' +
      'Preferred name on receipt: \n\n' +
      '— Sent from agulannafoundation.org';
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  function updateBankRequest() {
    var link = document.getElementById('requestBank');
    if (link) link.href = bankDetailsMailto(selectedAmount);
  }

  // ── CLIPBOARD ──
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function flashButton(btn, ok) {
    var label = btn.querySelector('.copy-label') || btn;
    var original = label.getAttribute('data-' + currentLang) || label.getAttribute('data-en') || label.textContent;
    label.textContent = ok ? t('copied') : t('copyFail');
    if (ok) btn.classList.add('is-copied');
    clearTimeout(btn._afTimer);
    btn._afTimer = setTimeout(function () {
      btn.classList.remove('is-copied');
      label.innerHTML = label.getAttribute('data-' + currentLang) || original;
    }, 2400);
  }

  // ── MAILTO FORMS ──
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function openMail(form, subject, body) {
    var url = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    var full = 'To: ' + EMAIL + '\nSubject: ' + subject + '\n\n' + body;
    window.location.href = url;
    showConfirm(form, full);
  }
  function showConfirm(form, fullText) {
    var box = form.querySelector('.mail-confirm');
    if (box) box.parentNode.removeChild(box);
    box = document.createElement('div');
    box.className = 'mail-confirm';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    box.innerHTML = '<svg class="check-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>';
    var wrap = document.createElement('div');
    wrap.appendChild(i18n(document.createElement('p'), 'mailOpened'));
    wrap.appendChild(i18n(document.createElement('p'), 'noMail'));
    var actions = document.createElement('div');
    actions.className = 'mc-actions';
    var b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'mc-btn';
    var s1 = i18n(document.createElement('span'), 'copyMsg'); s1.className = 'copy-label'; b1.appendChild(s1);
    var b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'mc-btn';
    var s2 = i18n(document.createElement('span'), 'copyEmail'); s2.className = 'copy-label'; b2.appendChild(s2);
    b1.addEventListener('click', function () { copyText(fullText).then(function (ok) { flashButton(b1, ok); }); });
    b2.addEventListener('click', function () { copyText(EMAIL).then(function (ok) { flashButton(b2, ok); }); });
    actions.appendChild(b1); actions.appendChild(b2);
    wrap.appendChild(actions);
    box.appendChild(wrap);
    form.appendChild(box);
  }
  function optionEnglish(selectId) {
    var s = document.getElementById(selectId);
    if (!s || !s.value) return '';
    var o = s.options[s.selectedIndex];
    return o.getAttribute('data-en') || o.textContent;
  }

  var contactForm = document.getElementById('contactForm');
  if (contactForm) contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var topic = optionEnglish('cSubject') || 'General enquiry';
    var body = 'Name: ' + val('cName') + '\nEmail: ' + val('cEmail') + '\nTopic: ' + topic + '\n\n' + val('cMsg') + '\n\n— Sent from agulannafoundation.org';
    openMail(contactForm, 'Website enquiry: ' + topic + ' — ' + val('cName'), body);
  });

  var applyForm = document.getElementById('applyForm');
  if (applyForm) applyForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var body = 'Scholarship application\n\n' +
      'Full name: ' + val('aName') + '\n' +
      'Email: ' + val('aEmail') + '\n' +
      'Phone: ' + (val('aPhone') || '—') + '\n' +
      'School / institution: ' + val('aSchool') + '\n' +
      'Course and level: ' + val('aCourse') + '\n\n' +
      'About my situation:\n' + val('aMsg') + '\n\n' +
      'Documents to attach: admission letter, school ID, fee schedule, guardian details.\n\n— Sent from agulannafoundation.org';
    openMail(applyForm, 'Scholarship application — ' + val('aName'), body);
  });

  var nlForm = document.getElementById('nlForm');
  if (nlForm) nlForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = val('nlEmail');
    openMail(nlForm, 'Please add me to Foundation updates', 'Please add ' + email + ' to the Agulanna Impact Foundation updates list.\n\n— Sent from agulannafoundation.org');
  });

  // ── MOBILE NAV ──
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });
    });
  }

  // ── NAV SCROLL STYLE ──
  var nav = document.querySelector('nav');
  window.addEventListener('scroll', function () {
    if (nav) nav.style.borderBottom = window.scrollY > 60 ? '1px solid rgba(255,255,255,.08)' : 'none';
  }, {passive: true});

  // ── YEAR ──
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  // ── TRANSPARENCY TIMELINE PROGRESS (Aceternity-style) ──
  var timeline = document.querySelector('.t-timeline');
  var steps = timeline ? timeline.querySelectorAll('.t-step') : [];
  function updateTimeline() {
    if (!timeline) return;
    var p = 1;
    if (!reduceMotion) {
      var r = timeline.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      p = Math.max(0, Math.min(1, p));
    }
    timeline.style.setProperty('--p', p.toFixed(3));
    steps.forEach(function (s, i) { s.classList.toggle('is-active', p >= (i / steps.length) + 0.04); });
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { ticking = false; updateTimeline(); });
  }, {passive: true});
  window.addEventListener('resize', updateTimeline);
  updateTimeline();

  // ── IMPACT NUMBERS (Transitions.dev-style pop-in count) ──
  function easeOutExpo(x) { return x === 1 ? 1 : 1 - Math.pow(2, -10 * x); }
  function runCount(el, delay) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    if (isNaN(target)) return;
    setTimeout(function () {
      el.parentNode.classList.add('pop');
      var start = performance.now();
      var duration = 1400;
      (function tick(now) {
        var x = Math.min((now - start) / duration, 1);
        el.textContent = String(Math.max(1, Math.round(easeOutExpo(x) * target)));
        if (x < 1) requestAnimationFrame(tick); else el.textContent = String(target);
      })(start);
    }, delay);
  }
  var impactSec = document.getElementById('impact');
  if (impactSec && !reduceMotion && 'IntersectionObserver' in window) {
    var counts = impactSec.querySelectorAll('.count[data-target]');
    var cObs = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        counts.forEach(function (el, i) { runCount(el, i * 140); });
        cObs.disconnect();
      }
    }, {threshold: 0.25});
    cObs.observe(impactSec);
  }

  // ── SCROLL REVEALS (staggered; skipped for reduced motion) ──
  var EASE = 'cubic-bezier(.22,1,.36,1)';
  function prep(el, from, dur, delay, ease) {
    el.style.opacity = '0';
    el.style.transform = from;
    el.style.transition = 'opacity ' + dur + 's ' + (ease || EASE) + ' ' + delay + 'ms, transform ' + dur + 's ' + (ease || EASE) + ' ' + delay + 'ms';
  }
  function show(el) { el.style.opacity = '1'; el.style.transform = 'none'; }
  function observeEach(els, threshold) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { show(en.target); obs.unobserve(en.target); } });
    }, {threshold: threshold || 0.08, rootMargin: '0px 0px -40px 0px'});
    els.forEach(function (el) { obs.observe(el); });
  }
  function reveal(selector, opts) {
    opts = opts || {};
    var els = document.querySelectorAll(selector);
    els.forEach(function (el, i) { prep(el, 'translateY(' + (opts.distance || '24px') + ')', opts.duration || 0.65, (opts.delay || 0) + i * (opts.stagger || 100)); });
    observeEach(els);
  }

  if (!reduceMotion && 'IntersectionObserver' in window) {
    // Hero (on load)
    var hero = document.querySelector('.hero-inner');
    if (hero) Array.prototype.forEach.call(hero.children, function (el, i) {
      prep(el, 'translateY(28px)', 0.8, i * 120);
      setTimeout(function () { show(el); }, 100 + i * 120);
    });
    reveal('.section-title', {stagger: 0, distance: '18px', duration: 0.6});
    reveal('.trust-item', {stagger: 80, distance: '16px', duration: 0.5});
    reveal('.program-card', {stagger: 90, distance: '24px'});
    reveal('.feature-figure', {stagger: 140, distance: '28px', duration: 0.8});
    reveal('.commitment-card', {stagger: 100, distance: '24px'});
    reveal('.t-step', {stagger: 120, distance: '20px'});
    reveal('.apply-steps li', {stagger: 80, distance: '16px'});
    reveal('.bank-card', {distance: '20px', duration: 0.7});
    reveal('.impact-photo', {distance: '24px', duration: 0.9});
    reveal('.footer-col', {stagger: 60, distance: '14px'});
    // Pillars slide in from alternating sides
    var pillars = document.querySelectorAll('.pillar');
    pillars.forEach(function (el, i) { prep(el, 'translateX(' + (i % 2 === 0 ? '-20px' : '20px') + ')', 0.6, i * 100, 'ease'); });
    observeEach(pillars, 0.1);
    // Impact cells spring in
    var cells = document.querySelectorAll('.impact-cell');
    cells.forEach(function (el, i) { prep(el, 'scale(.85) translateY(16px)', 0.6, i * 110, 'cubic-bezier(.34,1.56,.64,1)'); });
    observeEach(cells, 0.15);
  }

  // ── INITIAL LANGUAGE ──
  var saved = 'en';
  try { saved = localStorage.getItem('af-lang') || 'en'; } catch (e) { saved = 'en'; }
  if (saved !== 'en') setLang(saved); else updateDonateImpact(false);
  updateBankRequest();
})();
