"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides } from "@/lib/site";

const DURATION = 6500;

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = heroSlides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (window.scrollY > window.innerHeight * 0.5) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  return (
    <section
      id="top"
      className="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
      aria-roledescription="carousel"
    >
      {heroSlides.map((s, i) => (
        <div
          key={s.image}
          className={`hero__slide ${i === index ? "is-active" : ""}`}
          aria-hidden={i !== index}
        >
          <Image
            src={s.image}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className="hero__img"
          />
        </div>
      ))}
      <div className="hero__shade" />

      <div className="hero__content">
        {heroSlides.map((s, i) => (
          <div key={s.title} className={`hero__text ${i === index ? "is-active" : ""}`} aria-hidden={i !== index}>
            <p className="eyebrow">{s.eyebrow}</p>
            <h1>
              {s.title.split("\n").map((line, j) => (
                <span key={j} className="hero__line" style={{ transitionDelay: `${150 + j * 120}ms` }}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="hero__sub">{s.text}</p>
          </div>
        ))}
        <div className="hero__ctas">
          <a href="#estimate" className="btn btn--gold">Get a free estimate</a>
          <a href="#gallery" className="btn btn--ghost">See our work</a>
        </div>
      </div>

      <div className="hero__controls">
        <button className="hero__arrow" aria-label="Previous slide" onClick={() => go(index - 1)}>
          ←
        </button>
        <div className="hero__dots">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              className={`hero__dot ${i === index ? "is-active" : ""}`}
              onClick={() => go(i)}
            >
              <span
                key={`${index}-${paused}`}
                className="hero__dot-fill"
                style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? "paused" : "running" }}
              />
            </button>
          ))}
        </div>
        <button className="hero__arrow" aria-label="Next slide" onClick={() => go(index + 1)}>
          →
        </button>
        <span className="hero__count">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll down">
        <span />
      </a>
    </section>
  );
}
