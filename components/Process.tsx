import { steps } from "@/lib/site";

export default function Process() {
  return (
    <section className="section process">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow eyebrow--dark">How it works</p>
          <h2>From first call to last bite</h2>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
