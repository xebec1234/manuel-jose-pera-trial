import { phoneHref, site } from "../lib/site";
import { Bolt, MapPin, PhoneIcon, ShieldCheck } from "./Icons";

// The form is visual only. To make it work, turn this into a client component
// or point a <form action> at a route handler / form service.
export default function Estimate() {
  return (
    <section id="estimate" className="estimate">
      <div className="est-grid">
        <div className="est-left on-dark">
          <span className="pill pill--light">Free estimate</span>
          <h2 className="h2 h2--lg">Tell us what&apos;s going on.</h2>
          <p>Send the short form and we&apos;ll call you back. Or skip it and call us right now.</p>
          <a className="btn btn--invert" href={phoneHref}>
            <PhoneIcon size={26} />
            {site.phone}
          </a>
          <div className="est-points">
            <span>
              <ShieldCheck />
              Licensed &amp; insured
            </span>
            <span>
              <MapPin />
              Local to {site.town}
            </span>
            <span>
              <Bolt />
              Fast response
            </span>
          </div>
        </div>

        <div className="form">
          <h3>Request your free estimate</h3>
          <div className="row">
            <label className="field">
              Your name
              <input type="text" name="name" placeholder="Full name" autoComplete="name" />
            </label>
            <label className="field">
              Phone
              <input
                type="tel"
                name="phone"
                placeholder="Best number to reach you"
                autoComplete="tel"
              />
            </label>
          </div>
          <label className="field">
            Service address or ZIP
            <input type="text" name="address" placeholder="Where is the system?" />
          </label>
          <label className="field">
            What do you need?
            <select name="service" defaultValue="Septic repair">
              <option>Septic repair</option>
              <option>New septic system</option>
              <option>Drain field</option>
              <option>Aerobic system</option>
              <option>Pump or lift station</option>
              <option>Risers &amp; lids</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label className="field">
            Tell us what&apos;s happening
            <textarea
              name="message"
              rows={3}
              placeholder="Backups, alarms, wet spots in the yard..."
            />
          </label>
          <button className="btn btn--submit" type="button">
            Request my free estimate
          </button>
          <p className="form-note">We&apos;ll call you back to schedule. No obligation.</p>
        </div>
      </div>
    </section>
  );
}
