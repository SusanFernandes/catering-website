"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { videos, type VideoItem } from "@/lib/site";

export default function Videos() {
  const [active, setActive] = useState<VideoItem | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!active) return;
    setFailed(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="videos" className="section section--dark">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Watch</p>
          <h2>See us in action</h2>
        </div>
        <div className="videos">
          {videos.map((v, i) => (
            <button key={v.title} className={`video ${i === 0 ? "video--feature" : ""}`} onClick={() => setActive(v)}>
              <Image src={v.poster} alt="" fill sizes={i === 0 ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 100vw, 35vw"} />
              <span className="video__play" aria-hidden>
                <svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
              </span>
              <span className="video__meta">
                <strong>{v.title}</strong>
                <small>{v.caption}</small>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div className="lightbox" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <button className="lightbox__close" aria-label="Close">×</button>
          <div className="lightbox__video" onClick={(e) => e.stopPropagation()}>
            {active.youtubeId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0`}
                title={active.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : failed ? (
              <div className="lightbox__empty">
                <strong>Video coming soon</strong>
                <span>Add the file at <code>public{active.src}</code></span>
              </div>
            ) : (
              <video src={active.src} poster={active.poster} controls autoPlay playsInline onError={() => setFailed(true)} />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
