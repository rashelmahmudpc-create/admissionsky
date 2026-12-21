/* D-V189: Seed removed, সব content এখন server (cloud) থেকে sync হয়।
   app-seed.js খালি, fallback seed নেই। শুধু cloud-content-sync.js দিয়ে data আসবে। */
window.AH_SEED = { subjects: [], topics: [], questions: [], vocabulary: [], vocabularyMaster: [] };

/* Welcome UI loader only. The empty content seed and all authentication code stay unchanged. */
(() => {
  const base = new URL('.', document.currentScript.src);
  const version = 'sky-flow-20261221-campus-v15';
  const href = new URL(`sky-onboarding.css?v=${version}`, base).href;
  const load = () => {
    if (document.getElementById('ah-sky-ui-script')) return;
    const script = document.createElement('script');
    script.id = 'ah-sky-ui-script';
    script.src = new URL(`sky-onboarding.js?v=${version}`, base);
    script.defer = true;
    document.head.append(script);
  };
  // Reuse the account shell’s matching stylesheet, whether cached or still loading.
  const existing = document.getElementById('ah-sky-flow-style');
  if (existing?.href === href) {
    if (existing.sheet) load();
    else existing.addEventListener('load', load, { once: true });
    return;
  }
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = href;
  style.onload = load;
  document.head.append(style);
})();
