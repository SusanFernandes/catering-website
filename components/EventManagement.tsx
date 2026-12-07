import { eventPoints, site } from "@/lib/site";

export default function EventManagement() {
  return (
    <section id="events" className="section eventmgmt">
      <div className="container eventmgmt__inner">
        <p className="eyebrow">Event management</p>
        <h2>More than a caterer.</h2>
        <p className="lead">
          Need more than food? <strong>{site.fullName}</strong> plans the whole event: décor, venue, entertainment and on-the-day coordination. Book catering and event management together for a single point of contact.
        </p>
        <ul className="eventmgmt__points">
          {eventPoints.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="hero__ctas" style={{ justifyContent: "center" }}>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn btn--gold">
            Check availability
          </a>
          <a href="#contact" className="btn btn--ghost">
            Enquire →
          </a>
        </div>
      </div>
    </section>
  );
}
