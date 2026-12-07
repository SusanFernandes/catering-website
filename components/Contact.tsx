"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { sendEnquiry } from "@/lib/enquiry";

const empty = { name: "", phone: "", email: "", type: "", guests: "", date: "", notes: "" };

export default function Contact() {
  const [f, setF] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const tel = `tel:${site.phone.replace(/[^\d+]/g, "")}`;
  const cards = [
    { icon: "☎", label: "Call us", value: site.phone, href: tel },
    { icon: "✆", label: "WhatsApp", value: site.phone, href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi!")}` },
    { icon: "✉", label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: "⌖", label: "Address", value: site.address },
    { icon: "◷", label: "Open", value: site.hours },
  ];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendEnquiry(
        `New website enquiry from ${f.name}${f.type ? `: ${f.type}` : ""}`,
        { Name: f.name, Phone: f.phone, Email: f.email, "Event type": f.type, Guests: f.guests, Date: f.date, "Special requests": f.notes, Source: "Contact form" },
        f.email || undefined
      );
      setStatus("sent");
      setF(empty);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "");
      setStatus("error");
    }
  };

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        <div>
          <p className="eyebrow eyebrow--dark">Get in touch</p>
          <h2>
            Let&apos;s plan your <em>perfect event.</em>
          </h2>
          <p className="lead lead--dark">Tell us about your date, guest count and cuisine preferences. We&apos;ll get back with a tailored menu and quote within hours.</p>

          <div className="infocards">
            {cards.map((c) => {
              const body = (
                <>
                  <span className="infocard__icon" aria-hidden>{c.icon}</span>
                  <span>
                    <small>{c.label}</small>
                    <strong>{c.value}</strong>
                  </span>
                </>
              );
              return c.href ? (
                <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="infocard">
                  {body}
                </a>
              ) : (
                <div key={c.label} className="infocard">{body}</div>
              );
            })}
          </div>

          <div className="map">
            <iframe title="Map" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a href={mapLink} target="_blank" rel="noreferrer" className="map__link">
              Open in Maps ↗
            </a>
          </div>
        </div>

        <form onSubmit={submit} className="card contact__form">
          <div className="form">
            <div className="form__row">
              <label className="field"><span>Your name *</span><input required value={f.name} onChange={set("name")} autoComplete="name" /></label>
              <label className="field"><span>Phone *</span><input required type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></label>
            </div>
            <label className="field"><span>Email</span><input type="email" value={f.email} onChange={set("email")} autoComplete="email" /></label>
            <div className="form__row">
              <label className="field"><span>Event type</span><input placeholder="Wedding / Corporate / Birthday" value={f.type} onChange={set("type")} /></label>
              <label className="field"><span>Guest count</span><input type="number" min={1} placeholder="e.g. 200" value={f.guests} onChange={set("guests")} /></label>
            </div>
            <label className="field"><span>Event date</span><input type="date" value={f.date} onChange={set("date")} /></label>
            <label className="field"><span>Special requests</span><textarea rows={4} placeholder="Jain food, theme menu, live counters, décor…" value={f.notes} onChange={set("notes")} /></label>

            <button type="submit" disabled={status === "sending"} className="btn btn--gold btn--block">
              {status === "sending" ? "Sending…" : "Send enquiry"}
            </button>
            {status === "sent" && <p className="form__ok">✓ Thank you! We&apos;ve received your enquiry and will be in touch soon.</p>}
            {status === "error" && <p className="form__error">{errorMsg || "Sorry, that didn't go through."} You can also call us on {site.phone}.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
