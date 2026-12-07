import Image from "next/image";
import { services } from "@/lib/site";

export default function Services() {
  return (
    <section id="services" className="section section--dark">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">What we cater</p>
          <h2>Every kind of celebration</h2>
        </div>
        <div className="services">
          {services.map((s, i) => (
            <article key={s.title} className="service">
              <Image src={s.image} alt={s.title} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
              <div className="service__body">
                <span className="service__num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a href="#estimate" className="service__link">Plan yours →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
