import { useEffect, useMemo, useState } from "react";
import { committeeEvents } from "../data/portfolio";

const filters = ["All", "Walkathon", "Graduation Pop Up", "Cake Sale"];

const evidenceItems = committeeEvents.flatMap((event) =>
  event.items.map((item) => ({
    ...item,
    event: event.title,
    dateLabel: event.dateLabel,
  })),
);

const typeStyles = {
  "Permit / Form": "bg-[#FAF8F5]/90 text-[#8B5A2B]",
  "Official Approval": "bg-[#13293D]/90 text-white",
  "On-Site Execution": "bg-[#FAF8F5]/90 text-[#2D6A4F]",
};

export default function Committee() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems = useMemo(
    () =>
      activeFilter === "All"
        ? evidenceItems
        : evidenceItems.filter((item) => item.event === activeFilter),
    [activeFilter],
  );

  const activeItem =
    lightboxIndex === null ? null : visibleItems[lightboxIndex] ?? null;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((index) =>
          index === null ? index : (index + 1) % visibleItems.length,
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((index) =>
          index === null
            ? index
            : (index - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  function countFor(filter) {
    if (filter === "All") return evidenceItems.length;
    return evidenceItems.filter((item) => item.event === filter).length;
  }

  function labelFor(filter) {
    const count = countFor(filter);
    return filter === "All" ? `All Evidence (${count})` : `${filter} (${count})`;
  }

  function showPrevious() {
    setLightboxIndex((index) =>
      index === null
        ? index
        : (index - 1 + visibleItems.length) % visibleItems.length,
    );
  }

  function showNext() {
    setLightboxIndex((index) =>
      index === null ? index : (index + 1) % visibleItems.length,
    );
  }

  return (
    <section className="bg-[#F4F0EA] px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <p className="text-xs font-semibold tracking-widest text-[#8B5A2B] uppercase">
            PORTFOLIO EVIDENCE ARCHIVE • HRM / AISM SEMINAR 1
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-[#13293D] md:text-5xl">
            Committee Contribution — Logistics Committee
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#334155] sm:text-lg">
            Responsible for inter-departmental communication, securing venue
            permits, obtaining official facilitator and dean signatures, and
            coordinating on-site event logistics.
          </p>
        </header>

        <div
          className="mb-10 flex flex-wrap items-center gap-2.5 border-b border-[#DCD2C4] pb-6"
          role="tablist"
          aria-label="Filter evidence by event"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(filter);
                  setLightboxIndex(null);
                }}
                className={
                  isActive
                    ? "rounded-full bg-[#13293D] px-4 py-2 text-sm font-medium text-white shadow-sm"
                    : "cursor-pointer rounded-full border border-[#DCD2C4] bg-[#FAF8F5] px-4 py-2 text-sm font-medium text-[#334155] transition-colors hover:bg-[#E8E0D5]/60"
                }
              >
                {labelFor(filter)}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#DCD2C4] bg-[#FAF8F5] text-left shadow-sm transition-all duration-200 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE3D9]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <span
                  className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide shadow-sm backdrop-blur-md ${typeStyles[item.evidenceType]}`}
                >
                  {item.evidenceType}
                </span>
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#13293D]/80 text-white opacity-90 transition-colors group-hover:bg-[#13293D]">
                  <span aria-hidden="true">↗</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="mb-1 text-xs font-semibold tracking-wider text-[#8B5A2B] uppercase">
                    {item.event} • {item.dateLabel}
                  </p>
                  <p className="text-sm leading-snug font-medium text-[#13293D] sm:text-base">
                    {item.caption}
                  </p>
                </div>
                <p className="mt-3 flex items-center justify-between border-t border-[#EAE3D9] pt-3 text-xs font-medium text-[#64748B] transition-colors group-hover:text-[#13293D]">
                  <span>View full-size evidence</span>
                  <span aria-hidden="true">→</span>
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#13293D]/90 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.event} evidence viewer`}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex max-h-full w-full max-w-5xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-[75vh] w-auto max-w-full rounded-xl bg-white object-contain shadow-2xl"
            />

            <div className="mt-4 flex w-full flex-col gap-4 rounded-2xl bg-[#FAF8F5] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wider text-[#8B5A2B] uppercase">
                  {activeItem.event} • {activeItem.evidenceType}
                </p>
                <p className="mt-1 text-sm leading-snug font-medium text-[#13293D] sm:text-base">
                  {activeItem.caption}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrevious}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCD2C4] text-[#13293D] transition-colors hover:bg-[#E8E0D5]/60"
                  aria-label="Previous evidence"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCD2C4] text-[#13293D] transition-colors hover:bg-[#E8E0D5]/60"
                  aria-label="Next evidence"
                >
                  →
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#13293D] text-lg text-white transition-colors hover:bg-[#1E3A5F]"
                  aria-label="Close evidence viewer"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
