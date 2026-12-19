import { reflection } from "../data/portfolio";

export default function Reflection() {
  return (
    <article className="mx-auto max-w-3xl">
      <h2 className="font-serif text-3xl text-navy">Reflection on Learning</h2>
      <div className="essay mt-6">
        {reflection.map((section) => (
          <section key={section.heading ?? section.paragraphs[0]}>
            {section.heading ? <h3>{section.heading}</h3> : null}
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
