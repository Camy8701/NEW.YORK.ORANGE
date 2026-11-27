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

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(location.pathname !== "/");
  const ref = useRef(null);
  useEffect(() => {
    const change = () => setVisible(location.pathname !== "/" || scrollY > 100);
    addEventListener("scroll", change, { passive: true });
    const close = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", close);
    return () => {
      removeEventListener("scroll", change);
      removeEventListener("keydown", close);
    };
  }, []);
  useEffect(() => {
    if (open) ref.current?.querySelector("a")?.focus();
  }, [open]);
  return (
    <nav
      className={`floating-nav ${visible ? "visible" : ""} ${open ? "open" : ""}`}
      aria-label="Main navigation"
    >
      <div
        ref={ref}
        id="navigation-links"
        className="nav-links"
        inert={!open ? true : undefined}
      >
        {site.nav.map(([name, url], i) => (
          <a
            key={url}
            href={url}
            style={{
              backgroundImage: `linear-gradient(transparent, #000b),url(${content[["home", "about-the-property", "suite-types", "team", "contact"][i]].images[0].src})`,
            }}
          >
            <span>{i === 1 ? "Property" : name}</span>
          </a>
        ))}
      </div>
      <div className="nav-bar">
        <a href="/">{site.name}</a>
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navigation-links"
          onClick={() => setOpen(!open)}
          className="menu-toggle"
        >
          <i />
          <i />
        </button>
      </div>
    </nav>
  );
}

export function Hero({ title, page, home = false }) {
  const titleRef = useRef(null);
  useLayoutEffect(() => {
    const fit = () => {
      const el = titleRef.current;
      if (!el) return;
      const mobile = innerWidth <= 600;
      const margin = home
        ? mobile
          ? 40
          : 100
        : page === "about-the-property"
          ? 40
          : 20;
      const target = innerWidth - margin;
      el.style.fontSize = "100px";
      for (let i = 0; i < 3; i++) {
        const width = el.getBoundingClientRect().width;
        el.style.fontSize =
          (parseFloat(el.style.fontSize) * target) / width + "px";
      }
    };
    document.fonts.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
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

export function FeatureIcon({ index }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {index === 0 ? (
        <>
          <path d="M4 14h22c10 0 8-12 1-10M4 20h29c8 0 6 10 0 8M10 27h9c8 0 7 10 1 8" />
        </>
      ) : index === 1 ? (
        <>
          <path d="M9 4v12m5-12v12M4 4v12q5 10 10 0M9 22v15M29 4q-9 11-4 19h6V4m0 19v14" />
        </>
      ) : index === 2 ? (
        <>
          <path d="M7 32Q-1 8 34 4q4 31-22 28M4 37 30 9" />
        </>
      ) : (
        <>
          <path d="m7 15 4 22h18l4-22ZM7 15q-7-8 4-9 5-9 11-1 12-6 12 6l-1 4M17 17v17m8-17v17" />
        </>
      )}
    </svg>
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
