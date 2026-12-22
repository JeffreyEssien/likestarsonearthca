import Image from "next/image";

export function TornPaperEdge({ position }: { position: "top" | "bottom" }) {
  const src =
    position === "top"
      ? "/textures/torn-edge-top.png"
      : "/textures/torn-edge-bottom.png";

  return (
    <div
      className={
        position === "top"
          ? "bg-surface relative h-12 sm:h-20 w-full overflow-hidden -mb-px select-none pointer-events-none"
          : "bg-surface relative h-12 sm:h-20 w-full overflow-hidden -mt-px select-none pointer-events-none"
      }
      aria-hidden="true"
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
    </div>
  );
}
