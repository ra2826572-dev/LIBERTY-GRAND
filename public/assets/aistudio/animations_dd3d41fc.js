// Website animations: React ya plain HTML dono ke liye
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const style = document.createElement('style');
  style.textContent = `
  [data-anim].a-wait{opacity:0;translate:0 40px}
  [data-anim="left"].a-wait{translate:-50px 0}
  [data-anim="right"].a-wait{translate:50px 0}
  [data-anim="zoom"].a-wait{translate:0 0;scale:.9}
  [data-anim].a-run{transition:opacity .8s ease,translate .8s cubic-bezier(.2,.8,.2,1),scale .8s cubic-bezier(.2,.8,.2,1)}
  .hero-zoom{animation:heroZoom 12s ease-out both}
  @keyframes heroZoom{from{scale:1.15}to{scale:1}}
  .card-lift{transition:transform .3s ease,box-shadow .3s ease}
  .card-lift:hover{transform:translateY(-8px);box-shadow:0 16px 32px rgb(0 0 0/.2)}
  .btn-pulse{animation:pulse 2s ease-in-out infinite}
  @keyframes pulse{50%{scale:1.06}}`;
  document.head.appendChild(style);

  const seen = new WeakSet();
  const io = new IntersectionObserver(entries => {
    let i = 0;
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.style.transitionDelay = `${i++ * 100}ms`;
      el.classList.add('a-run');
      el.classList.remove('a-wait');
      io.unobserve(el);
      // animation ke baad element ki apni styling wapas
      setTimeout(() => { el.classList.remove('a-run'); el.style.transitionDelay = ''; }, 1500);
    });
  }, { threshold: 0.15 });

  const scan = () => document.querySelectorAll('[data-anim]').forEach(el => {
    if (seen.has(el)) return;
    seen.add(el);
    el.classList.add('a-wait');
    io.observe(el);
  });

  const start = () => {
    scan();
    // React mein page badalne par naye elements bhi pakre
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  };
  document.body ? start() : addEventListener('DOMContentLoaded', start);
})();
