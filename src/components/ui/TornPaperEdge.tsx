export function TornPaperEdge({
  position,
  fillClass = "text-primary",
}: {
  position: "top" | "bottom";
  fillClass?: string;
}) {
  if (position === "top") {
    return (
      <div className="bg-surface overflow-hidden leading-none -mb-px" aria-hidden="true">
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className={`w-full h-10 sm:h-16 block ${fillClass}`}
        >
          <path
            fill="currentColor"
            d="M0,52 L64,44 L118,58 L190,34 L256,48 L330,22 L412,42 L488,28 L572,54 L650,30 L734,46 L818,18 L902,40 L984,26 L1068,50 L1146,32 L1234,54 L1318,28 L1388,44 L1440,36 L1440,84 L0,84 Z"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="bg-surface overflow-hidden leading-none -mt-px" aria-hidden="true">
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className={`w-full h-10 sm:h-16 block ${fillClass}`}
      >
        <path
          fill="currentColor"
          d="M0,0 L1440,0 L1440,34 L1374,48 L1296,26 L1212,52 L1130,30 L1044,58 L958,32 L872,46 L788,22 L702,48 L616,30 L528,56 L444,28 L358,46 L274,24 L188,52 L102,34 L38,48 L0,40 Z"
        />
      </svg>
    </div>
  );
}
