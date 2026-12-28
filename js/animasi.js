// SELALU MULAI DARI ATAS SAAT DIBUKA
history.scrollRestoration = "manual";
if (location.hash) history.replaceState(null, "", location.pathname);
addEventListener("load", () => scrollTo({ top: 0, behavior: "instant" }));

// SOROTAN KURSOR, BAR GULIR, KARTU 3D, DAN PARTIKEL
const hero = document.getElementById("hero");
hero.onpointermove = (e) => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty("--x", e.clientX - r.left + "px");
  hero.style.setProperty("--y", e.clientY - r.top + "px");
};
addEventListener(
  "scroll",
  () => {
    document.getElementById("bar").style.width =
      (scrollY / (document.documentElement.scrollHeight - innerHeight)) * 100 +
      "%";
  },
  { passive: true },
);

const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll(".bingkai,.layar").forEach((el) => {
  el.onpointermove = (e) => {
    if (tenang || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.transform = `perspective(700px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 10}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 10}deg)`;
  };
  el.onpointerleave = () => (el.style.transform = "");
});
if (!tenang) {
  const io = new IntersectionObserver((a) =>
    a.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("muncul");
        x.target.classList.remove("sembunyi");
        io.unobserve(x.target);
      }
    }),
  );
  document
    .querySelectorAll("h2,.bagian,.karya h4,.bingkai,.layar,dl div")
    .forEach((el) => {
      el.classList.add("sembunyi");
      io.observe(el);
    });
  // efek teks terurai pada judul
  document.querySelectorAll("h2,.bagian").forEach((el) => {
    const t = el.textContent;
    new IntersectionObserver((a, o) => {
      if (!a[0].isIntersecting) return;
      o.disconnect();
      let i = 0;
      const w = setInterval(() => {
        el.textContent = [...t]
          .map((c, k) =>
            k < i || c === " " ? c : "01#/<>_"[(Math.random() * 7) | 0],
          )
          .join("");
        if ((i += 0.6) > t.length) {
          el.textContent = t;
          clearInterval(w);
        }
      }, 30);
    }).observe(el);
  });
  const c = document.getElementById("jaring"),
    g = c.getContext("2d");
  let w, h, p;
  const ukur = () => {
    w = c.width = innerWidth;
    h = c.height = innerHeight;
    p = Array.from({ length: Math.min(80, (w / 16) | 0) }, () => [
      Math.random() * w,
      Math.random() * h,
      Math.random() - 0.5,
      Math.random() - 0.5,
    ]);
  };
  ukur();
  addEventListener("resize", ukur);
  (function gerak() {
    g.clearRect(0, 0, w, h);
    g.fillStyle = "#fff8";
    p.forEach((a, i) => {
      a[0] = (a[0] + a[2] * 0.5 + w) % w;
      a[1] = (a[1] + a[3] * 0.5 + h) % h;
      g.fillRect(a[0], a[1], 2, 2);
      for (let j = i + 1; j < p.length; j++) {
        const d = Math.hypot(a[0] - p[j][0], a[1] - p[j][1]);
        if (d < 130) {
          g.strokeStyle = `rgba(255,255,255,${(1 - d / 130) * 0.25})`;
          g.beginPath();
          g.moveTo(a[0], a[1]);
          g.lineTo(p[j][0], p[j][1]);
          g.stroke();
        }
      }
    });
    requestAnimationFrame(gerak);
  })();
}
