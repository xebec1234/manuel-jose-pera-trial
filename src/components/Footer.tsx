import Image from "next/image";
import { phoneHref, site } from "../lib/site";

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="ft-top">
        <div className="ft-brand">
          <div className="ft-brand-row">
            <Image
              src="/logo-white.png"
              alt="CS Septic & Services"
              width={200}
              height={90}
              className="footer-logo"
            />
          </div>

          <p>
            Septic repair, new systems and service for homeowners in {site.town}{" "}
            and nearby.
          </p>
        </div>

        <div className="ft-col">
          <span className="ft-label">CALL US</span>
          <a className="ft-phone" href={phoneHref}>
            {site.phone}
          </a>
          <span className="ft-text">{site.hours}</span>
        </div>

        <div className="ft-col ft-text">
          <span className="ft-label">SERVICE AREA</span>
          <span>{site.serviceArea}</span>
          <span>Licensed &amp; insured · Lic. #{site.license}</span>
        </div>
      </div>

      <div className="ft-bottom">
        <div>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
