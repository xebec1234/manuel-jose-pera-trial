export const site = {
  name: "CS Septic & Services",
  phone: "(555) 084-2314", 
  town: "Cave Spring, SC",
  license: "sample-2334",
  hours: "8am–5pm, Mon–Fri",
  serviceArea: "Cave Spring, SC and nearby",
  googleReviewsUrl: "#reviews",
};

// Click-to-call link built from the number above.
export const phoneHref = `tel:+1${site.phone.replace(/\D/g, "")}`;

// ---------------------------------------------------------------------------
// Photos
// Put image files in /public/images and set the path, e.g. "/images/hero.png".
// Leave src as "" to show the gray placeholder.
// fit: "cover" fills the frame (normal photos).
//      "contain" keeps the whole picture visible: use it for transparent PNG cutouts.
// ---------------------------------------------------------------------------
export type Photo = { src: string; fit: "cover" | "contain" };

export const photos = {
  hero: { src: "/herro.jpe", fit: "cover" },
  repair: { src: "/repair.jpg", fit: "cover" },
  install: { src: "/installer-1.jpg", fit: "cover" },
  drainField: { src: "/drain.jpg", fit: "cover" },
  aerobic: { src: "/aerobic.jpg", fit: "cover" },
  pump: { src: "/pump.jpg", fit: "cover" },
  risers: { src: "/riser.jpg", fit: "cover" },
  jobInstall: { src: "/new.jpg", fit: "cover" },
  jobDrain: { src: "/drain-work.jpg", fit: "cover" },
  jobRisers: { src: "/riser-work.jpg", fit: "cover" },
  crew: { src: "/truck.jpg", fit: "cover" },
} satisfies Record<string, Photo>;
