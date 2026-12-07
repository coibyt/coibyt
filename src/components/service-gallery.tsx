import { serviceImageUrl } from "@/lib/service-images";

/** A service's photos above its booking form: one large photo, or a row
 * that swipes sideways when there are several. */
export function ServiceGallery({ imageIds, name, rounded = "rounded-[2rem]" }: { imageIds: string[]; name: string; rounded?: string }) {
  if (imageIds.length === 0) return null;
  const many = imageIds.length > 1;
  return (
    <div
      className={`mb-5 flex snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] ${many ? "-mx-4 px-4 sm:mx-0 sm:px-0" : ""}`}
    >
      {imageIds.map((id, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={id}
          src={serviceImageUrl(id)}
          alt={i === 0 ? name : ""}
          loading={i === 0 ? "eager" : "lazy"}
          className={`aspect-[4/3] shrink-0 snap-center object-cover ${rounded} ${many ? "w-[85%] sm:w-[70%]" : "w-full"}`}
        />
      ))}
    </div>
  );
}
