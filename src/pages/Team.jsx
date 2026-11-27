import React, { useState } from "react";
import content from "../content.json";
import { team } from "../config";
import { Picture, Label, Paragraphs, Hero, ContactBanner } from "../components";
export function Team() {
  return (
    <>
      <Hero title="Team" page="team" />
      <section className="team-intro">
        <h2>Our values: the only code we insist on keeping!</h2>
        <div className="editorial reverse">
          <div className="editorial-copy">
            <h5>Envisioning tomorrow’s workspace today</h5>
            <Paragraphs items={content.team.paragraphs.slice(0, 3)} />
          </div>
          <Picture page="team" index={1} />
        </div>
      </section>
      <section className="team-section section">
        <Label>Management team</Label>
        <div className="team-grid">
          <h3>Our visionaries</h3>
          {team.map(([name, role], i) => (
            <article key={name}>
              <Picture page="team" index={i + 2} />
              <div>
                <h5>{name}</h5>
                <p>{role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
