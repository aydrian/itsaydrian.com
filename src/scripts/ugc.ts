// Analytics for the actions a brand takes on this page. The site-wide click
// tracker skips in-page and mailto links, so these are sent here.
const track = (name: string, params: Record<string, string>) => {
  const gtag = (window as any).gtag;
  if (typeof gtag === 'function') gtag('event', name, { page_path: location.pathname, ...params });
};

document.querySelectorAll<HTMLAnchorElement>('[data-ugc-cta]').forEach((link) => {
  link.addEventListener('click', () => {
    track('cta_click', {
      cta_id: link.dataset.ugcCta ?? '',
      cta_label: link.textContent?.trim().replace(/\s+/g, ' ') ?? '',
      transport_type: 'beacon',
    });
  });
});

// A hero poster scrolls to that clip in the grid and starts it playing.
document.querySelectorAll<HTMLAnchorElement>('[data-hero-clip]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    const item = document.getElementById(`clip-${link.dataset.heroClip}`);
    if (!item) return;
    event.preventDefault();
    track('cta_click', { cta_id: `hero_clip_${link.dataset.heroClip}`, cta_label: link.getAttribute('aria-label') ?? '' });
    item.scrollIntoView({ behavior: 'smooth', block: 'center' });
    item.querySelector<HTMLAnchorElement>('.short-embed-poster')?.click();
  });
});
