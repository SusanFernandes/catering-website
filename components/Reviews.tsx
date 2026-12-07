import { reviews, site } from "@/lib/site";

export default function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <section id="reviews" className="section reviews">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Google reviews</p>
          <h2>Loved by the families we serve</h2>
        </div>
        <div className="quotes">
          {reviews.map((r, i) => (
            <figure key={i} className="quote">
              <div className="quote__top">
                <span className="stars" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}</span>
                <small>{r.sample ? "Sample" : "Via Google"}</small>
              </div>
              <blockquote>“{r.text}”</blockquote>
              <figcaption>
                <strong>{r.name}</strong>
                <span>Google reviewer</span>
              </figcaption>
            </figure>
          ))}
        </div>
        {site.googleReviews && (
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <a href={site.googleReviews} target="_blank" rel="noreferrer" className="btn btn--gold">
              Read all reviews on Google
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
