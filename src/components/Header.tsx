
import Image from "next/image";
import { site, phoneHref } from "../lib/site";
import { PhoneIcon } from "./Icons";

export default function Header() {
  return (
    <header>
      <div className="hdr">
        <a href="#top" className="brand" aria-label="CS Septic and Services, home">
          <Image
            src="/cs-logo.png"
            alt="CS Septic & Services"
            width={200}
            height={90}
            priority
            className="header-logo"
          />
        </a>

        <nav className="nav" aria-label="Main">
          <a href="#services">Services</a>
          <a href="#how">How it works</a>
          <a href="#why">Why us</a>
          <a href="#reviews">Reviews</a>
        </nav>

        <a className="btn btn--hdr" href={phoneHref}>
          <PhoneIcon size={22} />
          <span className="btn-stack">
            <small>Call now</small>
            <strong>{site.phone}</strong>
          </span>
        </a>
      </div>
    </header>
  );
}
