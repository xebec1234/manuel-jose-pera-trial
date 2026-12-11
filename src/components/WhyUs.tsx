import { phoneHref, site, photos } from "../lib/site";
import { Bolt, MapPin, PhoneIcon, ShieldCheck } from "./Icons";
import PhotoSlot from "./PhotoSlot";
import { PipeDivider } from "./Dividers";

export default function WhyUs() {
  return (
    <section id="why" className="why">
      <div className="why-grid">
        <div className="why-left">
          <span className="pill">Why homeowners call us</span>
          <h2 className="h2">Local, licensed and quick to show up.</h2>
          <p className="lead lead--sm">
            Septic trouble doesn&apos;t wait. You get a real local crew, straight answers and
            a clear estimate.
          </p>
          <a className="btn btn--md" href={phoneHref}>
            <PhoneIcon size={22} />
            Call {site.phone}
          </a>
          <PhotoSlot variant="crew" label="Crew and truck photo" photo={photos.crew} />
        </div>

        <div className="why-right">
          <div className="why-card">
            <span className="icon-dot icon-dot--sm">
              <ShieldCheck size={26} />
            </span>
            <div>
              <h3>Licensed &amp; insured</h3>
              <p>
                Fully licensed for septic work and insured for your peace of mind. Lic. #
                {site.license}
              </p>
            </div>
          </div>

          <div className="why-card">
            <span className="icon-dot icon-dot--sm">
              <MapPin size={26} />
            </span>
            <div>
              <h3>Local and locally owned</h3>
              <p>
                Based right here in {site.town}. We know the soil, the codes and the
                neighbors.
              </p>
            </div>
          </div>

          <div className="why-card">
            <span className="icon-dot icon-dot--sm">
              <Bolt size={26} />
            </span>
            <div>
              <h3>Fast response</h3>
              <p>
                Call and we&apos;ll get a crew moving quickly, because a septic problem is
                never convenient.
              </p>
            </div>
          </div>
        </div>
      </div>

      <PipeDivider style={{ marginTop: 48 }} />
    </section>
  );
}
