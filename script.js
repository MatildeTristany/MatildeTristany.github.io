// Progressive enhancement: navigation remains usable without JavaScript.
const links = document.querySelectorAll('nav a');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      links.forEach(link => {
        const active = link.hash === '#' + entry.target.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-10% 0px -65% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}

// Scroll-linked timeline: read geometry first, then update only visual state.
const timeline = document.querySelector('.timeline');
if (timeline) {
  const entries = [...timeline.querySelectorAll('article > div')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = null;
  function updateTimeline() {
    frame = null;
    const trigger = window.innerHeight * 0.6;
    const positions = entries.map(entry => entry.getBoundingClientRect());
    timeline.classList.toggle('scroll-timeline', !reducedMotion.matches);
    entries.forEach((entry, index) => {
      const rect = positions[index];
      const progress = Math.max(0, Math.min(1, (trigger - rect.top) / Math.max(1, rect.height)));
      entry.style.setProperty('--timeline-progress', String(progress));
      entry.classList.toggle('timeline-reached', trigger >= rect.top + 13);
    });
  }
  function scheduleTimeline() {
    if (frame === null) frame = requestAnimationFrame(updateTimeline);
  }
  window.addEventListener('scroll', scheduleTimeline, { passive: true });
  window.addEventListener('resize', scheduleTimeline);
  window.addEventListener('pageshow', scheduleTimeline);
  reducedMotion.addEventListener('change', scheduleTimeline);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleTimeline).observe(timeline);
  if (document.fonts) document.fonts.ready.then(scheduleTimeline);
  scheduleTimeline();
}
