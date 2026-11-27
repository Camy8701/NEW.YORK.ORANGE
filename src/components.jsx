import iconPaths from "./icon-paths.json";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import content from "./content.json";
import { site } from "./config";
const pageData = (page) => content[page];
export function Picture({
  page = "home",
  index = 0,
  className = "",
  parallax = false,
  ...rest
}) {
  const a = pageData(page).images[index];
  return (
    <div
      className={`picture ${className}`}
      data-parallax={parallax || undefined}
    >
      <img src={a.src} alt={a.alt} {...rest} />
    </div>
  );
}

export function Label({ children }) {
  return (
    <div className="section-label">
      <span>/</span> {children}
    </div>
  );
}

export function LinkButton({ href, children = "Learn more", className = "" }) {
  return (
    <a className={`button ${className}`} href={href}>
      {children}
    </a>
  );
}

export function Paragraphs({ items }) {
  return items.map((t, i) => <p key={i}>{t}</p>);
}

export function Navigation({
  pathname = globalThis.location?.pathname || "/",
}) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const toggleRef = useRef(null);
  const navRef = useRef(null);
  useEffect(() => {
    let previous = Math.max(0, window.scrollY);
    const onScroll = () => {
      const current = Math.max(0, window.scrollY);
      if (Math.abs(current - previous) < 8 && current > 48) return;
      setVisible(current < 48 || current < previous);
      previous = current;
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onOutsideClick = (event) => {
      if (!navRef.current?.contains(event.target)) setOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutsideClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutsideClick);
    };
  }, [open, pathname]);
  return (
    <nav
      ref={navRef}
      className={`site-navigation ${visible || open ? "is-visible" : ""} ${open ? "is-open" : ""}`}
      aria-label="Main navigation"
    >
      <a
        className="site-navigation-brand"
        href="/"
        aria-label={`${site.name} home`}
      >
        {site.name}
      </a>
      <a
        className="site-navigation-mobile-home"
        href="/"
        aria-current={pathname === "/" ? "page" : undefined}
      >
        Home
      </a>
      <button
        ref={toggleRef}
        className="site-navigation-toggle"
        aria-expanded={open}
        aria-controls="site-navigation-links"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
        <span aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
      <div className="site-navigation-links" id="site-navigation-links">
        {site.nav.map(([name, url]) => (
          <a
            key={url}
            href={url}
            aria-current={pathname === url ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {url === "/about-the-property"
              ? "Property"
              : url === "/suite-types"
                ? "Suites"
                : name}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function Hero({ title, page, home = false }) {
  const titleRef = useRef(null);
  useLayoutEffect(() => {
    const el = titleRef.current;
    const heading = el?.parentElement;
    if (!el || !heading) return;
    let cancelled = false;
    let fontReady = false;
    heading.removeAttribute("data-fitted");
    const fit = () => {
      if (cancelled || !fontReady) return;
      const containerWidth = heading.clientWidth;
      const mobile = containerWidth <= 600;
      const margin = home
        ? mobile
          ? 40
          : 100
        : page === "about-the-property"
          ? 40
          : 20;
      const target = Math.max(1, containerWidth - margin);
      el.style.fontSize = "100px";
      for (let i = 0; i < 3; i++) {
        const width = el.getBoundingClientRect().width;
        if (!width) return;
        el.style.fontSize =
          (parseFloat(el.style.fontSize) * target) / width + "px";
      }
      heading.setAttribute("data-fitted", "true");
    };
    const reveal = () => {
      if (cancelled) return;
      fontReady = true;
      fit();
    };
    const font = '400 100px "Inter Tight"';
    if (document.fonts.check(font, title)) reveal();
    else document.fonts.load(font, title).then(reveal, reveal);
    const observer = new ResizeObserver(fit);
    observer.observe(heading);
    return () => {
      cancelled = true;
      observer.disconnect();
      heading.removeAttribute("data-fitted");
    };
  }, [title, home, page]);
  return (
    <header
      className={`hero ${home ? "home-hero" : "page-hero"} ${page || ""}`}
    >
      {home ? (
        <>
          <Picture index={0} className="liberty" />
          <div className="orange-half">
            <Picture index={1} className="arch" />
          </div>
          <h5 className="hero-caption">
            Experience unmatched sophistication and relaxation in New York
            City's center.
          </h5>
        </>
      ) : (
        <Picture page={page} className="hero-background" />
      )}
      <h1>
        <span ref={titleRef}>{title}</span>
      </h1>
      {home && (
        <a
          className="scroll-cue"
          href="#about"
          aria-label="Explore the property"
        >
          <span />
        </a>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <a className="wordmark" href="/">
          {site.name}
        </a>
        <div className="footer-groups">
          <div>
            <h6>Links</h6>
            <div>
              {site.nav.map(([n, u]) => (
                <a href={u} key={u}>
                  {n}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h6>Contact</h6>
            <div>
              <a href={`mailto:${site.email}`}>Email</a>
              <a href={`tel:${site.phoneHref}`}>Phone</a>
            </div>
          </div>
          <div>
            <h6>Social media</h6>
            <div>
              <a href="https://www.instagram.com/theashariqbal">Instagram</a>
              <span>Linkedin</span>
              <a href="https://twitter.com/theashariqbal">X</a>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{site.copyright}</span>
        <span>
          <span className="muted">Designed by </span>
          <a href="https://theashariqbal.com">Ashar Iqbal</a>
        </span>
      </div>
    </footer>
  );
}

export function ContactBanner() {
  return (
    <section className="contact-banner section">
      <Label>Get in touch</Label>
      <div className="banner">
        <Picture index={9} parallax />
        <div className="banner-shade" />
        <div className="marquee" aria-label="Comfort Starts Here">
          <div>
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i} aria-hidden={i > 0}>
                Comfort Starts Here
              </span>
            ))}
          </div>
        </div>
        <div className="banner-copy">
          <p>{content.home.paragraphs[2]}</p>
          <LinkButton href="/contact" />
        </div>
      </div>
    </section>
  );
}

export function Icon({ name, className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {iconPaths[name].map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
export function FeatureIcon({ index }) {
  return (
    <Icon
      name={
        [
          "Floor-to-ceiling",
          "State-of-the-art kitchens",
          "Spa like bathrooms",
          "Private cinema",
        ][index]
      }
    />
  );
}
export function Stats({ suite }) {
  return (
    <div className="stats">
      {[
        ["Bedrooms", suite.bedrooms],
        ["Bathrooms", suite.bathrooms],
        ["Sqft", suite.area],
        ["Price", suite.price],
      ].map(([k, v]) => (
        <div key={k}>
          <h6>{k}</h6>
          <p>{v}</p>
        </div>
      ))}
    </div>
  );
}
