import { guestEssay } from "../data/portfolio";

const sessionDetails = [
  { label: "Date", value: "Saturday, October 31, 2026" },
  { label: "Theme", value: "Breast Cancer Diagnosis & Survivorship" },
  { label: "Connection", value: "UTech Student & Family Resilience" },
  { label: "Course Module", value: "HRM / AISM Seminar 1" },
];

const takeaways = [
  {
    title: "Early Detection",
    text: "Prioritizing regular self-examinations and preventative screenings.",
  },
  {
    title: "Prompt Medical Action",
    text: "Seeking professional care immediately when something does not feel right.",
  },
  {
    title: "Peer Education",
    text: "Sharing awareness to encourage family, friends, and fellow students to value their health.",
  },
];

export default function GuestReflection() {
  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-10">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C5DDD0] bg-[#E6EFEA] px-3 py-1 text-xs font-semibold tracking-widest text-[#2D6A4F] uppercase">
          <span className="h-2 w-2 rounded-full bg-[#2D6A4F]" aria-hidden="true" />
          GREEN ITEM • GUEST SPEAKER REFLECTION
        </p>
        <h2 className="max-w-3xl font-serif text-3xl leading-tight font-bold text-[#13293D] sm:text-4xl md:text-5xl">
          Essay on Reflections on a Guest Presenter’s Contribution
        </h2>
      </header>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <article className="rounded-2xl border border-[#DCD2C4] bg-[#FAF8F5] p-7 shadow-sm sm:p-10 lg:col-span-7">
          <div className="space-y-5 text-base leading-relaxed text-[#334155]">
            <p>{guestEssay[0]}</p>
            <p>{guestEssay[1]}</p>
            <blockquote className="my-7 rounded-r-xl border-l-4 border-[#9E5A63] bg-[#F4F0EA]/80 px-5 py-4">
              <p className="font-serif text-lg leading-snug text-[#13293D] italic">
                “It is extremely crucial that you don’t sit around and think about
                what-ifs—health should never be taken for granted.”
              </p>
            </blockquote>
            <p>{guestEssay[2]}</p>
          </div>
        </article>

        <aside className="space-y-6 lg:col-span-5">
          <section className="rounded-2xl border border-[#DCD2C4] bg-[#FAF8F5] p-6 shadow-sm">
            <h3 className="mb-4 text-xs font-semibold tracking-widest text-[#9E5A63] uppercase">
              SESSION OVERVIEW
            </h3>
            <dl className="space-y-3.5 text-sm">
              {sessionDetails.map((item) => (
                <div key={item.label} className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="font-semibold text-[#13293D]">{item.label}</dt>
                  <dd className="text-[#334155] sm:text-right">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="rounded-2xl bg-[#13293D] p-6 text-white shadow-sm sm:p-7">
            <p className="mb-2 text-xs font-semibold tracking-widest text-[#E5A9B1] uppercase">
              CORE TAKEAWAYS
            </p>
            <h3 className="mb-4 font-serif text-xl font-bold text-white">
              Proactive Health & Awareness
            </h3>
            <ul className="space-y-3 text-sm text-slate-200">
              {takeaways.map((item) => (
                <li key={item.title}>
                  <span className="font-semibold text-white">{item.title}: </span>
                  {item.text}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
