export default function EvidenceFigure({ item }) {
  const imageClass =
    item.kind === "document"
      ? "mx-auto max-h-[42rem] w-full object-contain bg-white"
      : "mx-auto max-h-[36rem] w-full object-contain";

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
      <a
        href={item.src}
        target="_blank"
        rel="noreferrer"
        className="block bg-white p-3"
      >
        <img src={item.src} alt={item.alt} className={imageClass} />
      </a>
      <figcaption className="border-t border-line px-4 py-3 text-base leading-relaxed text-ink">
        {item.caption}
        <span className="mt-1 block text-sm text-navy/80">
          Open the image to read the full-size evidence.
        </span>
      </figcaption>
    </figure>
  );
}
