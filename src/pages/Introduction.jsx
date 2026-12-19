import { introduction } from "../data/portfolio";

export default function Introduction() {
  return (
    <article className="mx-auto max-w-3xl">
      <h2 className="font-serif text-3xl text-navy">Portfolio Introduction</h2>
      <div className="essay mt-6">
        {introduction.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
