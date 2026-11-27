import React, { useState } from "react";
import content from "../content.json";
import { suites, amenities } from "../config";
import {
  Picture,
  Hero,
  ContactBanner,
  FeatureIcon,
  Stats,
} from "../components";
import { suiteDescription, benefits } from "../suite-data";
export function SuiteDetails({ suite, i }) {
  return (
    <section
      id={suite.name.toLowerCase()}
      className={`suite-detail ${i % 2 ? "alternate" : ""}`}
    >
      <h3>{suite.name}</h3>
      <div className="suite-detail-grid">
        <div className="suite-copy">
          <Stats suite={suite} />
          <p>{suiteDescription(i)}</p>
          <div className="benefits">
            <h6>The benefits</h6>
            <ul>
              {benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="amenities">
            <h6>Amenities</h6>
            <div>
              {amenities.map((n, i) => (
                <span key={n}>
                  <FeatureIcon index={i % 4} />
                  {n}
                </span>
              ))}
            </div>
          </div>
          <a className="button filled" href="/assets/floor-plan.png" download>
            Download floor plan
          </a>
        </div>
        <Picture page="suite-types" index={i + 1} parallax />
      </div>
    </section>
  );
}

export function Suites() {
  return (
    <>
      <Hero title="Suite types" page="suite-types" />
      {suites.map((suite, i) => (
        <SuiteDetails suite={suite} i={i} key={suite.name} />
      ))}
      <ContactBanner />
    </>
  );
}
