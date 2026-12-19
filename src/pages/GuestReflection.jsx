import { guestEssay } from "../data/portfolio";

export default function GuestReflection() {
  return (
    <article className="mx-auto max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-pine">
        Green item
      </p>
      <h1 className="mt-2 font-serif text-3xl text-navy">
        Essay on reflections on a guest presenter’s contribution
      </h1>
      <div className="essay mt-6">
        {guestEssay.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
