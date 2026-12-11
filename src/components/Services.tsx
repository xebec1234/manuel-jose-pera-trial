import type { ComponentType } from "react";
import { phoneHref, site, photos } from "../lib/site";
import {
  ArrowRight,
  CycleIcon,
  FieldIcon,
  LidIcon,
  PhoneIcon,
  PumpIcon,
  TankIcon,
  WrenchIcon,
} from "./Icons";
import PhotoSlot from "./PhotoSlot";
import { RisersDivider } from "./Dividers";

type Service = {
  key: "repair" | "install" | "drainField" | "aerobic" | "pump" | "risers";
  title: string;
  text: string;
  photoLabel: string;
  Icon: ComponentType<{ size?: number }>;
};

const services: Service[] = [
  {
    key: "repair",
    title: "Septic repair",
    text: "Backups, slow drains, broken pipes or failing parts. We find the problem and fix it.",
    photoLabel: "Septic repair photo",
    Icon: WrenchIcon,
  },
  {
    key: "install",
    title: "New septic systems",
    text: "Complete installs for new builds and replacements, sized and set up the right way.",
    photoLabel: "New system install photo",
    Icon: TankIcon,
  },
  {
    key: "drainField",
    title: "Drain fields",
    text: "Soggy yard or slow drainage? We repair, replace and install drain fields.",
    photoLabel: "Drain field photo",
    Icon: FieldIcon,
  },
  {
    key: "aerobic",
    title: "Aerobic systems",
    text: "Installation, service and repair for aerobic systems, from alarms to spray heads.",
    photoLabel: "Aerobic system photo",
    Icon: CycleIcon,
  },
  {
    key: "pump",
    title: "Pumps & lift stations",
    text: "Pump replacement plus lift station installs and repairs to keep everything moving.",
    photoLabel: "Pump or lift station photo",
    Icon: PumpIcon,
  },
  {
    key: "risers",
    title: "Risers & lids",
    text: "Bring tank access up to ground level with new risers and secure lids.",
    photoLabel: "Riser and lid photo",
    Icon: LidIcon,
  },
];

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="wrap">
        <span className="pill">What we do</span>
        <h2 className="h2 h2--narrow">Everything your septic system needs.</h2>
        <p className="lead lead--md">
          From a quick repair to a brand-new system, one local crew handles it all.
        </p>

        <div className="svc-grid">
          {services.map(({ key, title, text, photoLabel, Icon }) => (
            <a key={key} className="card" href="#estimate">
              <PhotoSlot variant="card" label={photoLabel} photo={photos[key]} />
              <span className="icon-dot">
                <Icon />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="card-link">
                Get an estimate <ArrowRight />
              </span>
            </a>
          ))}
        </div>

        <div className="svc-cta">
          <span>Not sure what you need? Just call.</span>
          <a className="btn btn--sm" href={phoneHref}>
            <PhoneIcon size={20} />
            {site.phone}
          </a>
        </div>
      </div>

      <RisersDivider style={{ marginTop: 44 }} />
    </section>
  );
}
