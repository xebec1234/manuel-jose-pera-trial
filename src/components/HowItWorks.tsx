import { phoneHref, site, photos } from "../lib/site";
import { CheckCircle, ChevronRight } from "./Icons";
import PhotoSlot from "./PhotoSlot";
import { BubblesDivider } from "./Dividers";

export default function HowItWorks() {
  return (
    <section id="how" className="how">
      <div className="wrap">
        <span className="pill">How it works</span>
        <h2 className="h2">Simple as 1, 2, 3.</h2>

        <div className="steps">
          <div className="step">
            <div className="step-top">
              <span className="step-num">1</span>
              <span className="step-line" />
              <ChevronRight />
            </div>
            <h3>Call or send the form</h3>
            <p>
              Tell us what&apos;s going on. Call{" "}
              <a className="tel-inline" href={phoneHref}>
                {site.phone}
              </a>{" "}
              or fill out the short form below.
            </p>
          </div>

          <div className="step">
            <div className="step-top">
              <span className="step-num">2</span>
              <span className="step-line" />
              <ChevronRight />
            </div>
            <h3>We look it over</h3>
            <p>
              A pro checks your system and gives you a clear, upfront estimate before any
              work starts.
            </p>
          </div>

          <div className="step">
            <div className="step-top">
              <span className="step-num">3</span>
              <span className="step-line" />
              <CheckCircle />
            </div>
            <h3>We fix it right</h3>
            <p>Repairs and installs done properly, with your yard tidy when we leave.</p>
          </div>
        </div>

        <div className="work">
          <h3>Recent work</h3>
          <div className="work-grid">
            <PhotoSlot variant="job" label="Job photo: new tank install" photo={photos.jobInstall} />
            <PhotoSlot variant="job" label="Job photo: drain field work" photo={photos.jobDrain} />
            <PhotoSlot variant="job" label="Job photo: risers and lids" photo={photos.jobRisers} />
          </div>
        </div>
      </div>

      <BubblesDivider style={{ marginTop: 40 }} />
    </section>
  );
}
