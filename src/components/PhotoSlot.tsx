import Image from "next/image";
import type { Photo } from "../lib/site";

type Variant = "hero" | "card" | "job" | "crew";

const sizes: Record<Variant, string> = {
  hero: "(max-width: 900px) 100vw, 580px",
  card: "(max-width: 700px) 100vw, 400px",
  job: "(max-width: 700px) 100vw, 400px",
  crew: "(max-width: 900px) 100vw, 560px",
};

type Props = {
  variant: Variant;
  label: string; // placeholder text and image alt text
  photo: Photo;
  priority?: boolean;
};

export default function PhotoSlot({ variant, label, photo, priority }: Props) {
  const cls = [
    "photo",
    `photo--${variant}`,
    photo.src ? "has-img" : "",
    photo.fit === "contain" ? "photo--contain" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls}>
      {photo.src ? (
        <Image
          src={photo.src}
          alt={label}
          fill
          sizes={sizes[variant]}
          priority={priority}
        />
      ) : (
        <span>{label}</span>
      )}
    </div>
  );
}
