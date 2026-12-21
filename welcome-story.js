/* Admission Sky: a self-paced tour. All account actions still belong to AdmissionSkyBridge. */
(() => {
  'use strict';
  const host = document.getElementById('ah-welcome-story');
  if (!host || window.AdmissionWelcomeStory) return;
  const $ = selector => host.querySelector(selector);
  const en = () => window.AhI18n?.get?.() === 'en';
  const t = (bn, english) => en() ? english : bn;
  const icon = d => `<svg class="entry-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const back = icon('M19 12H5m6-6-6 6 6 6');
  const forward = icon('M5 12h14m-6-6 6 6-6 6');
  const slides = [
    { mark: 'M4 5h16v15H4zM8 3v4m8-4v4M4 10h16m-12 5 2 2 5-5',
      bn: ['পড়ার পরিকল্পনা','ভর্তি প্রস্তুতি,','নিজের ছন্দে।','লক্ষ্য ঠিক করো, তারপর সময় অনুযায়ী প্রতিদিনের পড়া সাজিয়ে নাও।'],
      en: ['Study plan','Your goals,','your pace.','Set an admission goal and build a daily study plan around the time you have.'] },
    { mark: 'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6',
      bn: ['অনুশীলন','প্রশ্নের পর প্রশ্ন,','বাড়ুক আত্মবিশ্বাস।','বিষয় ধরে বিগত বছরের প্রশ্ন সমাধান করো। সময় বেঁধে মডেল টেস্ট দাও।'],
      en: ['Practice','Build confidence','with practice.','Explore past questions by subject, then try a timed mock exam.'] },
    { mark: 'M4 4v16h16M7 15l4-5 3 3 6-8m-5 0h5v5',
      bn: ['অগ্রগতি','ভুল থেকেই হোক','পরের প্রস্তুতি।','ফলাফল দেখে দুর্বল অধ্যায় খুঁজে নাও। ভুল হওয়া প্রশ্নগুলো আবার অনুশীলন করো।'],
      en: ['Progress','Turn mistakes','into progress.','Check your results, spot weak areas and retry the questions you missed.'] }
  ];
  let index = 0, lastChoice, touch;
  host.innerHTML = `<main class="sky-layout">
    <div class="sky-scene">
      <div class="sky-horizon" aria-hidden="true"></div>
      <div class="sky-mast"><div class="sky-brand">Admission <span>Sky</span></div>
        <button class="entry-language" type="button">${icon('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c6 5 6 15 0 20-6-5-6-15 0-20Z')}<span></span></button></div>
      <svg class="entry-plane" viewBox="0 0 400 134" fill="none" aria-hidden="true">
        <path d="M-5 96Q65 59 126 92c64 35 87-42 44-35s-7 114 129-8" stroke="#3466b0" stroke-dasharray="5 7" stroke-linecap="round" stroke-width="1.8"/>
        <g transform="translate(299 11)"><path d="M0 25 76 4 31 43Z" fill="#fff"/><path d="M25 39 76 4 31 62Z" fill="#3565cb"/><path d="m31 62 17-14-14-6Z" fill="#1c3978"/><path d="M34 42 76 4 61 62Z" fill="#fff"/></g>
      </svg>
    </div>
    <div class="sky-content">
      <section class="entry-tour" aria-labelledby="entry-title">
        <div class="entry-copy" aria-live="polite" aria-atomic="true">
          <div class="entry-topic"><i></i><span></span></div>
          <h1 id="entry-title"><span></span><em></em></h1><p></p>
        </div>
        <div class="entry-controls">
          <div class="entry-pages" role="group">${slides.map(() => '<button type="button"></button>').join('')}</div>
          <button class="entry-round entry-prev" type="button">${back}</button>
          <button class="entry-round entry-next" type="button">${forward}</button>
        </div>
        <button class="entry-primary" type="button" id="go"><span></span>${forward}</button>
        <p class="entry-again"><span></span> <button type="button" class="entry-text" data-enter="login"></button></p>
      </section>
      <section class="entry-choices" aria-labelledby="entry-choose" hidden>
        <button class="entry-round" id="bk" type="button">${back}</button>
        <h1 id="entry-choose" tabindex="-1"></h1>
        <button class="entry-primary entry-way" type="button" data-enter="signup">${icon('M3 21v-1a7 7 0 0 1 14 0v1M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0m5 0v6m-3-3h6')}<span><b></b><small></small></span>${forward}</button>
        <button class="entry-way" type="button" data-enter="login">${icon('M14 4h6v16h-6M3 12h12m-5-5 5 5-5 5')}<span><b></b><small></small></span>${forward}</button>
        <div class="entry-divider"></div>
        <div class="entry-social">
          <button type="button" data-enter="google"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.4Z"/><path fill="#34A853" d="M12 23.5c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3A11.5 11.5 0 0 0 12 23.5Z"/><path fill="#FBBC05" d="M5.6 14.2a6.9 6.9 0 0 1 0-4.4v-3H1.8a11.5 11.5 0 0 0 0 10.4l3.8-3Z"/><path fill="#EA4335" d="M12 5.4c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.5 11.5 0 0 0 1.8 6.8l3.8 3C6.5 7.4 9 5.4 12 5.4Z"/></svg></i>Google</button>
          <button type="button" data-enter="telegram"><i aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#29A9EB"/><path fill="white" d="m4 12 15-6-3 13-5-4-2 2v-3l7-6-8 5z"/></svg></i>Telegram</button>
        </div>
        <button type="button" class="entry-text entry-guest" data-enter="guest"></button>
      </section>
      <div class="entry-note" role="status"></div>
    </div>
  </main>`;
  const tour = $('.entry-tour'), choices = $('.entry-choices'), note = $('.entry-note');
  const dots = Array.from($('.entry-pages').children);
  function update() {
    const slide = slides[index];
    const [topic, first, last, detail] = en() ? slide.en : slide.bn;
    host.dataset.moment = String(index);
    $('.entry-topic i').innerHTML = icon(slide.mark);
    $('.entry-topic span').textContent = topic;
    $('#entry-title span').textContent = first + ' ';
    $('#entry-title em').textContent = last;
    $('.entry-copy p').textContent = detail;
    dots.forEach((dot, n) => {
      dot.setAttribute('aria-current', n === index ? 'step' : 'false');
      dot.setAttribute('aria-label', (en() ? slides[n].en : slides[n].bn)[0]);
    });
  }
  function translate() {
    const label = (selector, bn, eng) => $(selector).setAttribute('aria-label', t(bn, eng));
    const text = (selector, bn, eng) => { $(selector).textContent = t(bn, eng); };
    text('.entry-language span', 'English', 'বাংলা');
    $('.entry-language').hidden = !window.AhI18n?.set;
    $('.entry-language').lang = en() ? 'bn' : 'en';
    label('.entry-prev', 'আগের পর্ব', 'Previous slide');
    label('.entry-next', 'পরের পর্ব', 'Next slide');
    label('.entry-pages', 'পরিচিতি', 'Introduction');
    label('#bk', 'পরিচিতিতে ফিরে যাও', 'Back to introduction');
    text('#go span', 'শুরু করি', 'Get started');
    text('.entry-again span', 'আগেই অ্যাকাউন্ট খুলেছ?', 'Already have an account?');
    text('.entry-again button', 'সাইন ইন', 'Sign in');
    text('#entry-choose', 'কীভাবে শুরু করবে?', 'How would you like to start?');
    text('[data-enter="signup"] b', 'সাইন আপ', 'Sign up');
    text('[data-enter="signup"] small', 'নতুন অ্যাকাউন্ট খোলো', 'Create a new account');
    text('.entry-choices [data-enter="login"] b', 'সাইন ইন', 'Sign in');
    text('.entry-choices [data-enter="login"] small', 'আগের অ্যাকাউন্টে ফিরে যাও', 'Use your existing account');
    text('.entry-divider', 'অথবা', 'or');
    text('.entry-guest', 'অতিথি হিসেবে ঘুরে দেখি', 'Explore as a guest');
    note.textContent = '';
    update();
  }
  function change(n) {
    if (tour.hidden || n === index) return;
    index = (n + slides.length) % slides.length;
    update();
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      $('.entry-copy').animate?.([{ opacity: .35, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'ease-out' });
    }
  }
  function choose(on, focus = true) {
    host.classList.toggle('choosing', on);
    choices.hidden = !on;
    tour.hidden = on;
    note.textContent = '';
    host.scrollTop = $('.sky-content').scrollTop = 0;
    if (focus) (on ? $('#entry-choose') : $('#go')).focus({ preventScroll: true });
  }
  const unavailable = () => { note.textContent = t('এখন সংযোগ করা যাচ্ছে না। একটু পরে আবার চেষ্টা করো।', 'Unable to connect. Please try again shortly.'); };
  async function enter(event) {
    const button = event.currentTarget;
    const method = button.dataset.enter;
    const api = window.AdmissionSkyBridge;
    if (!api) return unavailable();
    lastChoice = button;
    note.textContent = '';
    if (method === 'guest') return api.continueGuest ? api.continueGuest() : unavailable();
    if (method === 'login' || method === 'signup') {
      // The existing shell trigger also waits for the deferred flow on cold starts.
      if (!window.AdmissionSkyFlow) {
        const trigger = host.parentElement.querySelector(`[data-role="welcome-${method}"]`);
        if (trigger) { trigger.click(); return; }
      }
      return method === 'login' ? api.showLogin() : api.showSignup();
    }
    const name = method === 'google' ? 'Google' : 'Telegram';
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    try {
      const ok = method === 'google' ? await api.google() : await api.telegram?.();
      if (!ok) note.textContent = t(`${name} এখন উপলব্ধ নয়। ইমেইল দিয়ে চেষ্টা করো।`, `${name} is unavailable. Try email instead.`);
    } catch (_) {
      note.textContent = t(`${name} দিয়ে সাইন ইন করা যায়নি। আবার চেষ্টা করো।`, `Couldn't sign in with ${name}. Please try again.`);
    } finally {
      button.disabled = false;
      button.removeAttribute('aria-busy');
    }
  }
  $('#go').addEventListener('click', () => choose(true));
  $('#bk').addEventListener('click', () => choose(false));
  $('.entry-language').addEventListener('click', () => {
    const picker = host.parentElement.querySelector('[data-role="welcome-language"]');
    const value = en() ? 'bn' : 'en';
    if (picker) { picker.value = value; picker.dispatchEvent(new Event('change')); }
    else window.AhI18n?.set?.(value);
  });
  window.addEventListener('ah:lang', translate);
  host.querySelectorAll('[data-enter]').forEach(button => button.addEventListener('click', enter));
  dots.forEach((dot, n) => dot.addEventListener('click', () => change(n)));
  $('.entry-prev').addEventListener('click', () => change(index - 1));
  $('.entry-next').addEventListener('click', () => change(index + 1));
  host.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape' && tour.hidden) choose(false);
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      change(index + (event.key === 'ArrowRight' ? 1 : -1));
      if (dots.includes(event.target)) dots[index].focus();
    }
  });
  host.addEventListener('touchstart', event => {
    touch = !tour.hidden && event.touches.length === 1 && !event.target.closest('button') ? event.touches[0] : null;
  }, { passive: true });
  host.addEventListener('touchend', event => {
    if (!touch) return;
    const dx = event.changedTouches[0].clientX - touch.clientX;
    const dy = event.changedTouches[0].clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.6)) change(index + (dx < 0 ? 1 : -1));
  }, { passive: true });
  translate();
  window.AdmissionWelcomeStory = Object.freeze({
    open() { index = 0; update(); choose(false, false); },
    close() { choose(false, false); },
    resize() { lastChoice?.focus({ preventScroll: true }); lastChoice = null; },
    el: () => host
  });
})();
