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
    let pending = false;
    function update() {
      pending = false;
      if (reduced) return;
      const track = document.querySelector(".gallery-scroll");
      if (track && innerWidth > 600) {
        const gallery = track.querySelector(".gallery");
        const r = track.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, -r.top / (r.height - innerHeight)),
        );
        gallery.style.transform = `translateX(${-progress * (gallery.scrollWidth - innerWidth)}px)`;
      }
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
      removeEventListener("scroll", scroll);
    };
  }, []);
  return null;
}
