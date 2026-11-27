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
    // Image scale is derived from the current viewport position on every frame.
    // No filled animation or unobserved card can retain a completed zoom.
    let frame = 0;
    function update() {
      frame = 0;
      if (reduced) return;
      const track = document.querySelector(".gallery-scroll");
      if (track) {
        const gallery = track.querySelector(".gallery");
        const r = track.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, -r.top / Math.max(1, r.height - innerHeight)),
        );
        const x = -progress * Math.max(0, gallery.scrollWidth - innerWidth);
        gallery.style.transform = `translateX(${x}px)`;
        gallery.style.setProperty("--gallery-x", `${x}px`);
        gallery.querySelectorAll(".zoom-card").forEach((card) => {
          const bounds = card.getBoundingClientRect();
          const vertical = Math.max(
            0,
            Math.min(
              1,
              (innerHeight - bounds.top) / Math.max(1, innerHeight * 0.8),
            ),
          );
          const horizontal = Math.max(
            0,
            Math.min(
              1,
              (innerWidth - bounds.left) /
                Math.max(1, Math.min(bounds.width, innerWidth)),
            ),
          );
          const entered = Math.min(vertical, horizontal);
          card.querySelector("img").style.transform =
            `scale(${1.25 - 0.25 * entered})`;
        });
      }
      document.querySelectorAll(".view-image").forEach((el) => {
        const r = el.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (innerHeight - r.top) / (innerHeight + r.height)),
        );
        el.style.setProperty("--view-zoom", `${1.15 - 0.15 * progress}`);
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
      if (!frame) frame = requestAnimationFrame(update);
    }
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("resize", scroll);
    update();
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      removeEventListener("scroll", scroll);
      removeEventListener("resize", scroll);
    };
  }, []);
  return null;
}
