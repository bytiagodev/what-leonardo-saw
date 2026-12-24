// The chalk arrows on a plate are drawn when the reader gets to them: first the push, then the turn it causes.
// Without this script, or with reduced motion, they are simply there.
if (document.documentElement.classList.contains('moving')) {
  const io = new IntersectionObserver((list) => {
    for (const e of list) if (e.isIntersecting) { e.target.classList.add('drawn'); io.unobserve(e.target); }
  }, { threshold: 0.6 });
  for (const el of document.querySelectorAll('.plate .chalk')) { el.classList.add('waiting'); io.observe(el.closest('.plate')); }
}
