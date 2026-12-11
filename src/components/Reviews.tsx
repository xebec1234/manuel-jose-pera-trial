import { site } from "../lib/site";
import { ArrowRight, GoogleLogo, Stars } from "./Icons";
import { DripsDivider } from "./Dividers";

// Replace with real reviews from your Google Business profile.
const reviews = [
  {
    text: "[Real customer review goes here. Paste one or two sentences from your Google profile.]",
    name: "[First name L.]",
  },
  {
    text: "[Real customer review goes here. Paste one or two sentences from your Google profile.]",
    name: "[First name L.]",
  },
  {
    text: "[Real customer review goes here. Paste one or two sentences from your Google profile.]",
    name: "[First name L.]",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="reviews">
      <div className="wrap">
        <span className="pill">Google reviews</span>
        <h2 className="h2">Neighbors say it best.</h2>

        <div className="rev-wrap">
          <div className="score">
            <span className="g-circle">
              <GoogleLogo size={30} />
            </span>
            <span className="score-num">5.0</span>
            <Stars size={24} color="#fff" />
            <span className="score-count">120+ Google reviews</span>
            <a href={site.googleReviewsUrl}>
              Read them on Google <ArrowRight />
            </a>
          </div>

          <div className="rev-grid">
            {reviews.map((r, i) => (
              <figure key={i} className="review">
                <Stars size={18} />
                <blockquote>{r.text}</blockquote>
                <figcaption>
                  {r.name} <span>· Google review</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <DripsDivider style={{ marginTop: 48 }} />
    </section>
  );
}
