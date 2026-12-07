import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <div className="brand brand--footer">
            <span className="brand__mark">✦</span>
            <span>
              <span className="brand__name">{site.name}</span>
              <span className="brand__tag">{site.tagline}</span>
            </span>
          </div>
          <p className="footer__blurb">Premium multi-cuisine catering and event planning for weddings, corporate hospitality and milestone celebrations.</p>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.address}</span>
        </div>
        <div>
          <h4>Explore</h4>
          <a href="#menus">Menus</a>
          <a href="#gallery">Gallery</a>
          <a href="#videos">Videos</a>
          <a href="#events">Event management</a>
          <a href="#estimate">Free estimate</a>
        </div>
        <div>
          <h4>Follow</h4>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
          {site.instagram && <a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a>}
          {site.facebook && <a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a>}
          {site.youtube && <a href={site.youtube} target="_blank" rel="noreferrer">YouTube</a>}
          {site.googleReviews && <a href={site.googleReviews} target="_blank" rel="noreferrer">Google Reviews</a>}
        </div>
      </div>
      <div className="container footer__base">
        © {new Date().getFullYear()} {site.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
