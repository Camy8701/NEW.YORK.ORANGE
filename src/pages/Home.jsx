import React, { useState } from "react";
import content from "../content.json";
import { site, suites } from "../config";
import {
  Picture,
  Label,
  LinkButton,
  Paragraphs,
  Hero,
  ContactBanner,
  FeatureIcon,
  Stats,
} from "../components";
import { suiteDescription } from "../suite-data";
const featureNames = [
  "Floor-to-ceiling",
  "State-of-the-art kitchens",
  "Spa like bathrooms",
  "Private cinema",
];
export function HomeAbout() {
  return (
    <section className="home-about" id="about">
      <div className="section-heading">
        <Label>About</Label>
        <h2 className="reveal">
          Discover unparalleled elegance and comfort in the heart of New York
          City.
        </h2>
      </div>
      <div className="editorial">
        <Picture index={2} parallax className="reveal" />
        <div className="editorial-copy reveal">
          <Paragraphs items={content.home.paragraphs.slice(0, 3)} />
          <LinkButton href="/about-the-property" />
        </div>
      </div>
    </section>
  );
}

export function Features() {
  const [active, setActive] = useState(0);
  return (
    <section className="features">
      <div className="section-heading">
        <Label>Features</Label>
      </div>
      <div className="feature-layout">
        <div className="feature-menu">
          <div
            role="tablist"
            aria-label="Property features"
            className="feature-tabs"
          >
            {featureNames.map((n, i) => (
              <button
                role="tab"
                id={"feature-tab-" + i}
                aria-selected={active === i}
                aria-controls="feature-panel"
                key={n}
                onClick={() => setActive(i)}
              >
                <FeatureIcon index={i} />
                <span>{n}</span>
              </button>
            ))}
          </div>
          <h5>Furnished with the finest you can request</h5>
        </div>
        <div
          className="feature-content"
          id="feature-panel"
          role="tabpanel"
          aria-labelledby={"feature-tab-" + active}
        >
          <div className="picture">
            <img
              key={active}
              src={
                "/assets/" +
                [
                  "OuwoKVblABGmbA4DsWHq8tx5Jts.jpg",
                  "tBVAMdkz2pEVCAAk2aH5GiGt84.jpg",
                  "kMrz014iwnYcn9u8B6r0ReJhY.jpg",
                  "XEZowc3yDguhGfVweAQ7pHjUfw.jpg",
                ][active]
              }
              alt={featureNames[active]}
            />
          </div>
          <div key={active} className="feature-description">
            <h3>
              {
                [
                  "Floor-to-ceiling windows",
                  "State-of-the-art kitchens",
                  "Spa like bathrooms",
                  "Private cinemas",
                ][active]
              }
            </h3>
            <p>{content.home.paragraphs[3]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Nearby() {
  return (
    <section className="nearby section">
      <Label>Nearby locations</Label>
      <h2 className="reveal">Within the heart of New York</h2>
      <div className="nearby-grid">
        {["World-class dining", "Shopping", "Times square", "Central park"].map(
          (n, i) => (
            <div key={n} className="reveal">
              <Picture index={i + 4} />
              <h5>{n}</h5>
              <p>Approx. {(i + 1) * 5} mins away</p>
            </div>
          ),
        )}
      </div>
      <Picture index={8} className="skyline reveal" parallax />
    </section>
  );
}

export function SuiteOverview() {
  const [active, setActive] = useState(null);
  return (
    <section className="suite-overview section">
      <Label>Suite types</Label>
      {suites.map((s, i) => (
        <div className="suite-row-wrap" key={s.name}>
          <button
            className="suite-row"
            aria-expanded={active === i}
            aria-controls={"suite-summary-" + i}
            onClick={() => setActive(active === i ? null : i)}
          >
            <h5>{s.name}</h5>
            <Stats suite={s} />
            <span className="more">
              More info <b>{active === i ? "−" : "+"}</b>
            </span>
          </button>
          {active === i && (
            <div className="suite-summary" id={"suite-summary-" + i}>
              <div>
                <h6>{s.name}</h6>
                <p>{suiteDescription(i)}</p>
                <a
                  className="button filled"
                  href="/assets/floor-plan.png"
                  download
                >
                  Download floor plan
                </a>
              </div>
              <div className="picture">
                <img
                  src="/assets/suite-floor-plan.png"
                  alt="A floor plan of a house"
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero home title={site.city} />
      <HomeAbout />
      <Features />
      <Nearby />
      <SuiteOverview />
      <ContactBanner />
    </>
  );
}
