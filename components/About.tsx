import Image from "next/image";
import { site, stats } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <div className="about__media">
          <div className="about__img about__img--a">
            <Image
              src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80"
              alt="Freshly cooked curries"
              fill
              sizes="(max-width: 900px) 60vw, 30vw"
            />
          </div>
          <div className="about__img about__img--b">
            <Image
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80"
              alt="Fresh salad"
              fill
              sizes="(max-width: 900px) 45vw, 20vw"
            />
          </div>
          <div className="about__badge">
            <strong>Since</strong>
            <span>{site.since}</span>
          </div>
        </div>

        <div className="about__copy">
          <p className="eyebrow eyebrow--dark">Our story</p>
          <h2>
            Cooked like it&apos;s for family. <em>Served like it&apos;s for royalty.</em>
          </h2>
          <p>
            {site.fullName} started in a single home kitchen and now caters weddings, corporate galas and
            intimate dinners across {site.address}. Every dish is cooked fresh on site by our own chefs,
            using recipes we&apos;ve refined over thousands of events.
          </p>
          <p>
            Pure vegetarian, Jain, non-vegetarian or a mix: we plan the menu around your guests, handle the
            service, and clear up afterwards, so you get to enjoy your own celebration.
          </p>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat__value">{s.value}</span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
