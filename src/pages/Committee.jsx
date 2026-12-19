import EvidenceFigure from "../components/EvidenceFigure";
import { committeeEvents, student } from "../data/portfolio";

export default function Committee() {
  return (
    <article>
      <h1 className="font-serif text-3xl text-navy">
        Committee Contribution — Logistics Committee
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed">
        {student.committee}. {student.role}.
      </p>

      <div className="mt-8 space-y-12">
        {committeeEvents.map((event) => (
          <section key={event.title}>
            <h2 className="font-serif text-2xl text-navy">{event.title}</h2>
            <div className="mt-5 grid gap-6 lg:grid-cols-2">
              {event.items.map((item) => (
                <EvidenceFigure key={item.src} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
