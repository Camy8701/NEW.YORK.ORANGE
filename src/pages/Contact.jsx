import React, { useState } from "react";
import content from "../content.json";
import { site } from "../config";
import { Picture, Label, Hero } from "../components";
export function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  async function submit(e) {
    e.preventDefault();
    if (!site.formEndpoint) {
      setStatus(
        "Online submission is not configured for this template. Please contact us by email or phone.",
      );
      return;
    }
    setSending(true);
    try {
      const response = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
      });
      if (!response.ok) throw Error();
      setStatus("Thank you. Your message has been sent.");
      e.target.reset();
    } catch {
      setStatus(
        "Your message could not be sent. Please try again or contact us by email.",
      );
    } finally {
      setSending(false);
    }
  }
  return (
    <>
      <Hero title="Contact" page="contact" />
      <section className="reach-out">
        <div>
          <h2>Reach out</h2>
          <h4>
            <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
            <br />
            {site.location}
          </h4>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <Picture page="contact" index={1} />
      </section>
      <section className="contact-form section">
        <Label>Reach out</Label>
        <div>
          <h3>Drop a message</h3>
          <form onSubmit={submit}>
            <label>
              Name
              <input
                name="name"
                placeholder="Jane Smith"
                autoComplete="name"
                required
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                placeholder="jane@properto.com"
                autoComplete="email"
                required
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                placeholder="Drop your message here"
                required
                rows="5"
              />
            </label>
            <button className="button filled" disabled={sending}>
              {sending ? "Sending…" : "Submit"}
            </button>
            <p role="status">{status}</p>
          </form>
        </div>
      </section>
    </>
  );
}
