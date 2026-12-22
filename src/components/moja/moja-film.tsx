/** One of the salon's own films in the gold arch of mojabeauty.fi: silent, looping. */
export function MojaFilm({ name, className = "", eager = false }: { name: string; className?: string; eager?: boolean }) {
  return (
    <div className={`moja-arch ${className}`}>
      <div className="moja-arch-in">
        <video src={`/moja/${name}.mp4`} poster={`/moja/${name}.jpg`} autoPlay muted loop playsInline preload={eager ? "auto" : "metadata"} aria-hidden />
      </div>
    </div>
  );
}
