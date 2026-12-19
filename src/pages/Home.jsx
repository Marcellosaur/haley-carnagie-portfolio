import { Link } from "react-router-dom";
import { navItems, seminarObjectives, student } from "../data/portfolio";

export default function Home() {
  const sections = navItems.filter((item) => item.to !== "/");

  return (
    <div className="space-y-10">
      <section className="grid items-center gap-8 rounded-3xl border border-line bg-card p-6 shadow-sm md:grid-cols-[240px_1fr] md:p-8">
        <img
          src={student.photo.src}
          alt={student.photo.alt}
          className="mx-auto w-full max-w-[240px] rounded-2xl object-cover"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-pine">
            Seminar 1 e-portfolio
          </p>
          <h1 className="mt-2 font-serif text-3xl leading-tight text-navy sm:text-4xl">
            {student.name}
          </h1>
          <p className="mt-3 text-lg leading-relaxed">{student.program}</p>
          <p className="mt-2 text-base leading-relaxed">
            {student.committee}. {student.role}.
          </p>
          <p className="mt-2 text-base">
            {student.university} · {student.course}
          </p>
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-navy">Portfolio sections</h2>
        <p className="mt-2 max-w-3xl text-lg leading-relaxed">
          Each section below is one part of the Seminar 1 portfolio.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {sections.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="block rounded-2xl border border-line bg-card px-5 py-4 text-lg font-semibold text-navy no-underline shadow-sm hover:border-pine"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-line bg-card p-6">
        <h2 className="font-serif text-2xl text-navy">Seminar 1 objectives</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed">
          {seminarObjectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
