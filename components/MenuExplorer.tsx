"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { courseImages, courseMeta, cuisineMenus, type CourseKey } from "@/lib/menu";

type Diet = "all" | "veg" | "nonveg";

export default function MenuExplorer() {
  const [cuisineKey, setCuisineKey] = useState(cuisineMenus[0].key);
  const [courseKey, setCourseKey] = useState<CourseKey>("drinks");
  const [diet, setDiet] = useState<Diet>("all");

  const cuisine = cuisineMenus.find((c) => c.key === cuisineKey)!;
  const available = useMemo(() => (Object.keys(courseMeta) as CourseKey[]).filter((k) => cuisine.courses[k]?.length), [cuisine]);
  const active: CourseKey = available.includes(courseKey) ? courseKey : available[0];
  const meta = courseMeta[active];

  const all = cuisine.courses[active] ?? [];
  const dishes = all.filter((d) => (diet === "all" ? true : diet === "veg" ? d.veg : !d.veg));
  const hasNonVeg = all.some((d) => !d.veg);

  return (
    <section id="menus" className="section menus">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow eyebrow--dark">Menu explorer</p>
          <h2>
            A taste of what&apos;s <em>possible</em> on your menu
          </h2>
          <p className="lead lead--dark">
            Pick a cuisine, then browse by course. Every menu is fully customisable to your event, guests and dietary needs, and we can mix cuisines in one spread.
          </p>
        </div>

        <div className="cuisines" role="tablist" aria-label="Cuisine">
          {cuisineMenus.map((c) => (
            <button
              key={c.key}
              role="tab"
              aria-selected={c.key === cuisineKey}
              className={`cuisine ${c.key === cuisineKey ? "is-active" : ""}`}
              onClick={() => setCuisineKey(c.key)}
            >
              <span aria-hidden>{c.emoji}</span> {c.label}
            </button>
          ))}
        </div>

        <p className="menus__blurb">{cuisine.blurb}</p>

        <div className="menus__bar">
          <div role="tablist" aria-label="Course" className="tabs">
            {available.map((k) => (
              <button key={k} role="tab" aria-selected={k === active} className={`tab ${k === active ? "is-active" : ""}`} onClick={() => setCourseKey(k)}>
                <span aria-hidden>{courseMeta[k].icon}</span> {courseMeta[k].label}
              </button>
            ))}
          </div>

          <div className="diet-filter" role="group" aria-label="Dietary filter">
            {([
              ["all", "All"],
              ["veg", "Veg"],
              ["nonveg", "Non-veg"],
            ] as const).map(([val, label]) => (
              <button key={val} className={`diet-filter__btn ${diet === val ? "is-active" : ""}`} aria-pressed={diet === val} onClick={() => setDiet(val)}>
                {val !== "all" && <i className={`diet diet--${val === "veg" ? "veg" : "nonveg"}`} />}
                {label}
              </button>
            ))}
          </div>
        </div>

        <div key={`${cuisine.key}-${active}`} className="menu">
          <div className="menu__img">
            <Image src={courseImages[active]} alt={meta.label} fill sizes="(max-width: 900px) 100vw, 34vw" />
          </div>
          <div className="menu__body">
            <h3>
              {cuisine.label} · {meta.label}
            </h3>
            <p>
              {meta.blurb} <strong>{dishes.length}</strong> dishes shown.
            </p>

            {dishes.length > 0 ? (
              <ul className="menu__list">
                {dishes.map((d) => (
                  <li key={d.name}>
                    <i className={`diet diet--${d.veg ? "veg" : "nonveg"}`} aria-label={d.veg ? "Vegetarian" : "Non-vegetarian"} />
                    {d.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="menu__empty">{hasNonVeg ? "No dishes match this filter." : "This course is fully vegetarian: switch to “All” or “Veg”."}</p>
            )}

            <p className="menu__note">* Indicative selections. Full menus shared on enquiry, with seasonal and regional specialities and custom requests welcome.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
