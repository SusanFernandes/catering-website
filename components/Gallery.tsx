"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { gallery } from "@/lib/site";

export default function Gallery() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(gallery.map((g) => g.category)))], []);
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);

  const items = filter === "All" ? gallery : gallery.filter((g) => g.category === filter);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + items.length) % items.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, items.length]);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section__head section__head--row">
          <div>
            <p className="eyebrow eyebrow--dark">Gallery</p>
            <h2>A taste of our work</h2>
          </div>
          <div className="chips" role="tablist">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                className={`chip ${filter === c ? "is-active" : ""}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="masonry">
          {items.map((g, i) => (
            <button
              key={g.src}
              className={`masonry__item ${g.tall ? "is-tall" : ""}`}
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${g.alt}`}
            >
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 700px) 50vw, 25vw" />
              <span className="masonry__cap">
                <small>{g.category}</small>
                {g.alt}
              </span>
            </button>
          ))}
        </div>
      </div>

      {open !== null && items[open] && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <button className="lightbox__close" aria-label="Close">×</button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + items.length) % items.length);
            }}
          >
            ←
          </button>
          <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()}>
            <Image src={items[open].src} alt={items[open].alt} fill sizes="90vw" style={{ objectFit: "contain" }} />
            <figcaption>
              {items[open].alt} · {open + 1}/{items.length}
            </figcaption>
          </figure>
          <button
            className="lightbox__nav lightbox__nav--next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % items.length);
            }}
          >
            →
          </button>
        </div>
      )}
    </section>
  );
}
