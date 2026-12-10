// Looping demo videos: play only while on screen; with reduced motion, don't autoplay and show controls.
(function () {
  var vids = Array.prototype.slice.call(document.querySelectorAll("video[data-loop]"));
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  vids.forEach(function (v) {
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    if (reduce) { v.controls = true; return; }
    // Clicking a video toggles controls, so visitors can scrub or go fullscreen.
    v.addEventListener("click", function () { v.controls = true; });
  });
  if (reduce) return;
  if (!("IntersectionObserver" in window)) { vids.forEach(function (v) { v.play().catch(function () {}); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) e.target.play().catch(function () {});
      else e.target.pause();
    });
  }, { threshold: 0.25 });
  vids.forEach(function (v) { io.observe(v); });
})();
