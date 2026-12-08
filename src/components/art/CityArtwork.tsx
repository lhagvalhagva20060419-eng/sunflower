import Image from "next/image";
import { SignalFlower } from "./SignalFlower";

export function CityArtwork({ finale = false }: { finale?: boolean }) {
  return (
    <div
      className={`city-art ${finale ? "city-art--final" : ""}`}
      aria-hidden="true"
    >
      <Image
        src={`/assets/images/winter-${finale ? "gold" : "blue"}.svg`}
        alt=""
        fill
        sizes="100vw"
        loading={finale ? "lazy" : "eager"}
        fetchPriority={finale ? "auto" : "high"}
        className="city-image"
      />
      {!finale && (
        <>
          <div className="city-grid" />
          <div className="signal-traces">
            <svg viewBox="0 0 700 570" fill="none" preserveAspectRatio="none">
              <g stroke="#a1d4d8" strokeOpacity=".34">
                <path d="M22 126h86l34 33h57m479 268h-86l-30-28h-68M23 468h42l33-36h44m536-308h-58l-39 34h-63" />
                <path d="M60 35h46m-23-8v16m518 478h45m-22-8v16M42 261h17m-8-8v16m598 44h20m-10-8v16" />
                <circle cx="199" cy="159" r="3" />
                <circle cx="494" cy="399" r="3" />
                <circle cx="142" cy="432" r="3" />
                <circle cx="518" cy="158" r="3" />
              </g>
            </svg>
          </div>
          <SignalFlower className="hero-signal" />
          <div className="art-scanline" />
        </>
      )}
    </div>
  );
}
