import React, { useState } from "react";
import content from "../content.json";
import { Picture, Label, Paragraphs, Hero, ContactBanner } from "../components";
export function Property() {
  const [view, setView] = useState(0);
  return (
    <>
      <Hero title="Property" page="about-the-property" />
      <section className="property-intro">
        <h2 className="reveal">
          Discover unparalleled elegance and comfort in the heart of New York
          City.
        </h2>
        <div className="editorial reverse">
          <div className="editorial-copy">
            <Paragraphs
              items={content["about-the-property"].paragraphs.slice(0, 4)}
            />
          </div>
          <Picture
            page="about-the-property"
            index={1}
            parallax
            className="reveal"
          />
        </div>
      </section>
      <section className="reasons section">
        <Label>Why move</Label>
        {[
          "Luxury Living",
          "Sleep Soundly",
          "Hear Nature",
          "Stay Fit",
          "Dine Well",
        ].map((n, i) => (
          <div className="reason" key={n}>
            <div className="reason-line">
              <h3 className="reveal">{n}</h3>
              <span>0{i + 1}</span>
            </div>
          </div>
        ))}
      </section>
      <section className="location section">
        <Label>Location</Label>
        <h3 className="reveal">
          Ideal location for living in harmony with nature.
        </h3>
        <div className="drive-layout">
          <div>
            {["Shopping malls", "Restaurants", "Wellness Retreats"].map(
              (n, i) => (
                <article key={n}>
                  <div>
                    <h4>{n}</h4>
                    <span>
                      <b>{[4, 6, 10][i]}</b>{" "}
                      <small>
                        Min
                        <br />
                        drive
                      </small>
                    </span>
                  </div>
                  <Picture page="about-the-property" index={i + 2} />
                </article>
              ),
            )}
          </div>
          <div className="road">
            <Picture page="about-the-property" index={5} />
          </div>
        </div>
      </section>
      <section className="views section">
        <Label>Views</Label>
        <div className="view-tabs" role="tablist" aria-label="Views">
          {["Skyline", "Central Park", "Hudson river"].map((n, i) => (
            <button
              role="tab"
              aria-selected={view === i}
              onClick={() => setView(i)}
              key={n}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="view-content">
          <div className="picture view-image zoom-card">
            <img
              key={view}
              src={
                "/assets/" +
                [
                  "IqTqLepDsXH5rBG7rDozlAv5FW4.jpg",
                  "qrrdOcm5TCZRzkhWsltIK2K50N0.jpg",
                  "Rdw1etHXjCajarw2hUj5kHmZKrM.jpg",
                ][view]
              }
              alt={["New York skyline", "Central Park", "Hudson River"][view]}
            />
          </div>
          <p>{content.home.paragraphs[0]}</p>
        </div>
      </section>
      <section className="gallery-scroll">
        <div className="gallery-sticky">
          <div className="gallery" aria-label="Property gallery" tabIndex="0">
            {[7, 8, 9, 10, 11, 12].map((i) => (
              <Picture
                page="about-the-property"
                index={i}
                key={i}
                className="zoom-card"
              />
            ))}
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
