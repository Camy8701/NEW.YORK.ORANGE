import { useEffect } from "react";
export default function Motion() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    // The reference uses a critically damped spring: mass 1, stiffness 400, damping 40.
    const zoomFrames = Array.from({ length: 61 }, (_, i) => {
      const t = i / 60;
      return {
        transform: `scale(${1 + 0.25 * (1 + 20 * t) * Math.exp(-20 * t)})`,
      };
    });
    const zoomObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!reduced)
              entry.target
                .querySelector("img")
                .animate(zoomFrames, {
                  duration: 1000,
                  fill: "forwards",
                  easing: "linear",
                });
            zoomObserver.unobserve(entry.target);
          }
        }),
      { threshold: 0.01 },
    );
    document.querySelectorAll(".gallery .zoom-card").forEach((el, i) => {
      if (i < 3) zoomObserver.observe(el);
    });
    let pending = false;
    function update() {
      pending = false;
      if (reduced) return;
      const track = document.querySelector(".gallery-scroll");
      if (track) {
        const gallery = track.querySelector(".gallery");
        const r = track.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, -r.top / (r.height - innerHeight)),
        );
        const x = -progress * (gallery.scrollWidth - innerWidth);
        gallery.style.transform = `translateX(${x}px)`;
        gallery.style.setProperty("--gallery-x", `${x}px`);
        gallery.querySelectorAll(".zoom-card img").forEach((img, i) => {
          if (i >= 3) img.style.transform = `scale(${1.25 - 0.25 * progress})`;
        });
      }
      document.querySelectorAll(".view-image").forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty(
          "--view-shift",
          `${-Math.max(0, Math.min(250, -r.top * 0.11))}px`,
        );
      });
      document.querySelectorAll("[data-parallax]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight)
          el.style.setProperty(
            "--shift",
            `${Math.max(-80, Math.min(80, (innerHeight / 2 - r.top - r.height / 2) * 0.12))}px`,
          );
      });
    }
    function scroll() {
      if (!pending) {
        pending = true;
        requestAnimationFrame(update);
      }
    }
    addEventListener("scroll", scroll, { passive: true });
    update();
    return () => {
      observer.disconnect();
      zoomObserver.disconnect();
      removeEventListener("scroll", scroll);
    };
  }, []);
  return null;
}
