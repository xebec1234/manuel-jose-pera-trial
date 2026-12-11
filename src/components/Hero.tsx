import { site, phoneHref, photos } from "../lib/site";
import {
  ArrowRight,
  Bolt,
  DropIcon,
  GoogleLogo,
  MapPin,
  PhoneIcon,
  ShieldCheck,
  Stars,
} from "./Icons";
import PhotoSlot from "./PhotoSlot";
import HeroIllustration from "./HeroIllustration";
import { WaveDivider } from "./Dividers";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="badge">
            <DropIcon />
            Serving {site.town} &amp; nearby areas
          </span>
          <h1>Septic repair &amp; installation you can count on.</h1>
          <p className="hero-sub">
            Repairs, new systems, drain fields, aerobic systems, pumps, risers and lids.
            Local pros who show up fast.
          </p>

          <div className="cta-row">
            <a className="btn btn--hero" href={phoneHref}>
              <PhoneIcon />
              Call {site.phone}
            </a>
            <a className="btn btn--outline" href="#estimate">
              Get a free estimate
              <ArrowRight />
            </a>
          </div>

          <div className="g-badge">
            <GoogleLogo />
            <Stars />
            <span>5.0 · 120+ Google reviews</span>
          </div>

          <div className="chips">
            <span>
              <ShieldCheck />
              Licensed &amp; insured
            </span>
            <span>
              <MapPin />
              Locally owned
            </span>
            <span>
              <Bolt />
              Fast response
            </span>
          </div>
        </div>

        <div className="hero-media">
          <PhotoSlot
            variant="hero"
            label="Hero photo: septic truck or crew at work"
            photo={photos.hero}
            priority
          />
          <div className="hero-illus">
            <HeroIllustration />
          </div>
        </div>
      </div>

      <WaveDivider />
    </section>
  );
}
