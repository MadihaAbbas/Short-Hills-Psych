import Image from "next/image";

export type Shot = "room" | "room-off" | "home" | "shelf" | "table" | "cat" | "light";
export type CutName = "couple" | "room-front" | "home-front" | "lamp";

/** A photo that fills its box. `at` is the point to keep in view, `zoom` moves the camera towards it. */
export function Photo({ shot, at = "50% 50%", zoom = 1, first = false, sizes = "100vw", className = "", alt = "" }: { shot: Shot; at?: string; zoom?: number; first?: boolean; sizes?: string; className?: string; alt?: string }) {
  return (
    <Image src={`/room/${shot}.jpg`} alt={alt} fill sizes={sizes} preload={first} className={`photo ${className}`} style={{ objectPosition: at, transformOrigin: at, transform: `scale(${zoom})` }} />
  );
}

/** A photo with its background cut away, so colour and lettering can sit behind it. */
export function Cut({ name, first = false, sizes = "100vw", className = "", alt = "" }: { name: CutName; first?: boolean; sizes?: string; className?: string; alt?: string }) {
  return <Image src={`/room/${name}.webp`} alt={alt} fill sizes={sizes} preload={first} className={`cut ${className}`} />;
}
