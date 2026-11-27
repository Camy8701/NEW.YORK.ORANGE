import React, { useState } from "react";
import content from "../content.json";
import { LinkButton } from "../components";
export function TypeSystem() {
  return (
    <main className="type-system">
      <h1>Type System</h1>
      <div className="type-row">
        <h6>Preview</h6>
        <h6>Level</h6>
        <h6>Size</h6>
        <h6>Weight</h6>
      </div>
      {[98, 80, 64, 48, 24, 20, 16].map((size, i) => (
        <div className="type-row" key={size}>
          <span style={{ fontSize: size }}>
            {i === 6 ? "P" : `Heading ${i + 1}`}
          </span>
          <span>{i + 1}</span>
          <span>{size}</span>
          <span>{i === 6 ? "Medium" : "Regular"}</span>
        </div>
      ))}
    </main>
  );
}

export function NotFound() {
  return (
    <section
      className="not-found"
      style={{
        backgroundImage: "url(/assets/sv1Q881JVuCHuYg23I7JP5Paojs.jpg)",
      }}
    >
      <h2>This page doesn't exist</h2>
      <h3>Let's take you back home!</h3>
      <LinkButton href="/">Back to home</LinkButton>
    </section>
  );
}
