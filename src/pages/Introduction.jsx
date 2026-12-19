import { introduction } from "../data/portfolio";

export default function Introduction() {
  return (
    <article className="mx-auto max-w-3xl">
      <h1 className="font-serif text-3xl text-navy">Portfolio Introduction</h1>
      <div className="essay mt-6">
        {introduction.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
