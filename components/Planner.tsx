"use client";

import { useState } from "react";
import { addons, cuisines, eventTypes, menuParts, site, styleOptions } from "@/lib/site";
import { sendEnquiry } from "@/lib/enquiry";

const steps = ["Event details", "Service style", "Menu", "Your details"];

const foodPrefs = [
  { value: "Veg", label: "Pure Veg", dot: "veg" },
  { value: "Non-veg", label: "Non-Veg", dot: "nonveg" },
  { value: "Both", label: "Veg + Non-Veg", dot: "both" },
  { value: "Jain", label: "Jain", dot: "veg" },
];

type Form = {
  eventType: string;
  guests: number;
  date: string;
  venue: string;
  style: string;
  food: string;
  cuisines: string[];
  menu: string[];
  addons: string[];
  name: string;
  phone: string;
  email: string;
  notes: string;
};

const initial: Form = {
  eventType: "",
  guests: 150,
  date: "",
  venue: "",
  style: "",
  food: "Both",
  cuisines: [],
  menu: [],
  addons: [],
  name: "",
  phone: "",
  email: "",
  notes: "",
};

type ListKey = "cuisines" | "menu" | "addons";

export default function Planner() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(initial);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const toggle = (k: ListKey, v: string) =>
    setF((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter((x) => x !== v) : [...p[k], v] }));

  const emailOk = !f.email.trim() || /^\S+@\S+\.\S+$/.test(f.email.trim());
  const phoneOk = f.phone.replace(/\D/g, "").length >= 7;
  const canNext = [
    !!f.eventType && f.guests >= 20,
    !!f.style,
    f.menu.length > 0,
    !!f.name.trim() && phoneOk && !!f.email.trim() && emailOk,
  ][step];

  const submit = async () => {
    setSending(true);
    setError("");
    try {
      await sendEnquiry(
        `Estimate request: ${f.eventType}, ${f.guests} guests (${f.name})`,
        {
          Name: f.name,
          Phone: f.phone,
          Email: f.email,
          Event: f.eventType,
          Guests: String(f.guests),
          Date: f.date,
          "Venue / Area": f.venue,
          "Service style": f.style,
          "Food preference": f.food,
          Cuisines: f.cuisines.join(", "),
          Menu: f.menu.join(", "),
          "Event management": f.addons.join(", "),
          Notes: f.notes,
          Source: "Estimate planner",
        },
        f.email.trim() || undefined
      );
      setDone(true);
    } catch (err) {
      setError(`${err instanceof Error ? err.message : "Sorry, that didn't go through."} You can also call us on ${site.phone}.`);
    } finally {
      setSending(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="estimate" className="section estimate">
      <div className="container">
        <div className="section__head section__head--center">
          <p className="eyebrow">Free estimate</p>
          <h2>Design your dream event</h2>
          <p className="lead">
            Answer four quick steps and we&apos;ll send a personalised menu and quote, with tasting availability, within 24 hours.
          </p>
        </div>

        <ol className="stepper">
          {steps.map((s, i) => {
            const state = done || i < step ? "done" : i === step ? "current" : "todo";
            return (
              <li key={s} className={`stepper__item is-${state}`}>
                <span className="stepper__dot">{state === "done" ? "✓" : i + 1}</span>
                <span className="stepper__label">{s}</span>
              </li>
            );
          })}
        </ol>

        <div className="card card--wide">
          {done ? (
            <div className="success">
              <div className="success__icon">✓</div>
              <h3>Request received!</h3>
              <p>Your event blueprint is with our team. We&apos;ll get back to you shortly with a personalised proposal.</p>
              <button
                className="btn btn--dark"
                onClick={() => {
                  setF(initial);
                  setStep(0);
                  setDone(false);
                }}
              >
                Plan another event
              </button>
            </div>
          ) : (
            <>
              {step === 0 && (
                <div className="form">
                  <div className="field">
                    <span>What are you celebrating? *</span>
                    <div className="chips chips--form">
                      {eventTypes.map((t) => (
                        <button type="button" key={t} aria-pressed={f.eventType === t} className={`chip ${f.eventType === t ? "is-active" : ""}`} onClick={() => set("eventType", t)}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="field">
                    <span>
                      Number of guests: <strong className="guests__value">{f.guests >= 2000 ? "2,000+" : f.guests}</strong> *
                    </span>
                    <div className="guests">
                      <input
                        type="range"
                        min={20}
                        max={2000}
                        step={10}
                        value={Math.min(Math.max(f.guests, 20), 2000)}
                        onChange={(e) => set("guests", Number(e.target.value))}
                        style={{ ["--p" as string]: `${((Math.min(Math.max(f.guests, 20), 2000) - 20) / 1980) * 100}%` }}
                        aria-label="Number of guests"
                      />
                      <input type="number" min={10} value={f.guests || ""} onChange={(e) => set("guests", Number(e.target.value))} className="guests__num" aria-label="Number of guests (exact)" />
                    </div>
                  </div>

                  <div className="form__row">
                    <label className="field">
                      <span>Event date</span>
                      <input type="date" min={today} value={f.date} onChange={(e) => set("date", e.target.value)} />
                    </label>
                    <label className="field">
                      <span>Venue or area</span>
                      <input placeholder="Venue name, or “need help finding one”" value={f.venue} onChange={(e) => set("venue", e.target.value)} />
                    </label>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="form">
                  <div className="field">
                    <span>How would you like it served? *</span>
                    <div className="options">
                      {styleOptions.map((s) => (
                        <button type="button" key={s.id} className={`option ${f.style === s.id ? "is-active" : ""}`} aria-pressed={f.style === s.id} onClick={() => set("style", s.id)}>
                          <strong>{s.id}</strong>
                          <small>{s.desc}</small>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="field">
                    <span>Food preference</span>
                    <div className="segmented">
                      {foodPrefs.map((p) => (
                        <button type="button" key={p.value} className={`segmented__opt ${f.food === p.value ? "is-active" : ""}`} onClick={() => set("food", p.value)} aria-pressed={f.food === p.value}>
                          <i className={`diet diet--${p.dot}`} />
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="field">
                    <span>
                      Cuisines <small>(pick any)</small>
                    </span>
                    <div className="chips chips--form">
                      {cuisines.map((c) => (
                        <button type="button" key={c} aria-pressed={f.cuisines.includes(c)} className={`chip ${f.cuisines.includes(c) ? "is-active" : ""}`} onClick={() => toggle("cuisines", c)}>
                          {f.cuisines.includes(c) ? "✓ " : ""}
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="form">
                  <div className="field">
                    <span>Which courses should we include? *</span>
                    <div className="chips chips--form">
                      {menuParts.map((m) => (
                        <button type="button" key={m} aria-pressed={f.menu.includes(m)} className={`chip ${f.menu.includes(m) ? "is-active" : ""}`} onClick={() => toggle("menu", m)}>
                          {f.menu.includes(m) ? "✓ " : ""}
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="field">
                    <span>
                      Add event management <small>(optional)</small>
                    </span>
                    <div className="chips chips--form">
                      {addons.map((a) => (
                        <button type="button" key={a} aria-pressed={f.addons.includes(a)} className={`chip ${f.addons.includes(a) ? "is-active" : ""}`} onClick={() => toggle("addons", a)}>
                          {f.addons.includes(a) ? "✓ " : ""}
                          {a}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="form">
                  <div className="form__row">
                    <label className="field">
                      <span>Your name *</span>
                      <input value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" />
                    </label>
                    <label className="field">
                      <span>Phone *</span>
                      <input type="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" placeholder="+91 98765 43210" />
                    </label>
                  </div>
                  <label className="field">
                    <span>Email *</span>
                    <input type="email" value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="So we can send your estimate" />
                  </label>
                  <label className="field">
                    <span>Anything else?</span>
                    <textarea rows={3} value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Budget per plate, theme, allergies, must-have dishes…" />
                  </label>
                  <div className="blueprint">
                    <strong>Your blueprint:</strong> {f.eventType} for {f.guests} guests
                    {f.date && ` on ${f.date}`} · {f.style} · {f.food} · {f.menu.join(", ")}
                    {f.addons.length > 0 && ` · plus ${f.addons.join(", ")}`}
                  </div>
                </div>
              )}

              {error && <p className="form__error">{error}</p>}

              <div className="wizard__nav">
                <button type="button" className="wizard__back" onClick={() => setStep((s) => s - 1)} disabled={step === 0}>
                  ← Back
                </button>
                {step < 3 ? (
                  <button type="button" className="btn btn--gold" disabled={!canNext} onClick={() => setStep((s) => s + 1)}>
                    Continue →
                  </button>
                ) : (
                  <button type="button" className="btn btn--gold" disabled={!canNext || sending} onClick={submit}>
                    {sending ? "Sending…" : "Get my free estimate"}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
