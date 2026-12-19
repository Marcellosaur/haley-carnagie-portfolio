import { reflection } from "../data/portfolio";

const introParagraphs = reflection[0].paragraphs;
const closingParagraph = reflection[4].paragraphs[0];

const events = [
  {
    number: "01",
    title: "Walkathon",
    paragraph: reflection[1].paragraphs[0],
    badges: ["Oct 31, 2026", "$25,000 Member Target", "Beneficiary: Jamaica Cancer Society"],
    role: "Role: Permits & Approvals",
  },
  {
    number: "02",
    title: "Graduation Pop Up",
    paragraph: reflection[2].paragraphs[0],
    badges: ["Nov 14–15, 2026", "2-Day Event", "Location: Near Auditorium"],
    role: "Role: Setup, Logistics & Sales",
  },
  {
    number: "03",
    title: "Cake Sale • Cake My Day",
    paragraph: reflection[3].paragraphs[0],
    badges: ["Nov 26–27, 2026", "Location: Sculpture Park"],
    role: "Role: Venue Permit & Dean Signatures",
  },
];

const skillTags = ["Communication", "Teamwork", "Event Planning"];
const competencyTags = [
  "Accountability & Initiative",
  "Cross-Department Communication",
  "Multi-Tasking & Operations",
];

function MetaBadge({ children }) {
  return (
    <span className="rounded-full border border-[#DCD2C4] bg-[#F4F0EA] px-3 py-1 text-xs font-medium text-[#13293D]">
      {children}
    </span>
  );
}

export default function Reflection() {
  return (
    <div className="mx-auto max-w-5xl">
      <header className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-[#8B5A2B] uppercase">
          HRM / AISM SEMINAR 1 • EXPERIENTIAL LEARNING
        </p>
        <h2 className="mt-2 font-serif text-4xl font-bold text-[#13293D] md:text-5xl">
          Reflection on Learning
        </h2>
      </header>

      <div className="mb-16 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-5 text-base leading-relaxed text-[#334155] lg:col-span-7">
          {introParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <aside className="rounded-r-2xl border-y border-r border-l-4 border-[#DCD2C4] border-l-[#8B5A2B] bg-[#FAF8F5] p-6 shadow-sm sm:p-7 lg:col-span-5">
          <p className="mb-2 text-xs font-semibold tracking-wider text-[#8B5A2B] uppercase">
            THE MINDSET SHIFT
          </p>
          <blockquote className="font-serif text-lg leading-snug text-[#13293D] italic">
            “More than fundraising—this module builds the communication, teamwork,
            and event-planning skills essential for the modern workplace.”
          </blockquote>
          <div className="mt-5 flex flex-wrap gap-2 border-t border-[#EAE3D9] pt-4">
            {skillTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#DCD2C4] bg-[#F4F0EA] px-3 py-1 text-xs font-medium text-[#13293D]"
              >
                {tag}
              </span>
            ))}
          </div>
        </aside>
      </div>

      <div className="relative space-y-8">
        <div
          aria-hidden="true"
          className="absolute top-4 bottom-4 left-5 hidden border-l-2 border-[#DCD2C4] md:block"
        />

        {events.map((event) => (
          <article key={event.number} className="relative md:pl-16">
            <span className="absolute top-7 left-0 hidden h-10 w-10 items-center justify-center rounded-full border border-[#DCD2C4] bg-[#FAF8F5] text-xs font-semibold text-[#8B5A2B] md:flex">
              {event.number}
            </span>

            <div className="rounded-2xl border border-[#DCD2C4] bg-[#FAF8F5] p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE3D9] pb-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD2C4] bg-[#F4F0EA] text-xs font-semibold text-[#8B5A2B] md:hidden">
                    {event.number}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#13293D]">
                    {event.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-medium">
                  {event.badges.map((badge) => (
                    <MetaBadge key={badge}>{badge}</MetaBadge>
                  ))}
                  <span className="rounded-full bg-[#8B5A2B]/10 px-3 py-1 font-semibold text-[#8B5A2B]">
                    {event.role}
                  </span>
                </div>
              </div>
              <p className="text-base leading-relaxed text-[#334155]">
                {event.paragraph}
              </p>
            </div>
          </article>
        ))}
      </div>

      <section className="relative mt-16 overflow-hidden rounded-2xl bg-[#13293D] p-7 text-white shadow-sm sm:p-10">
        <p className="mb-2 text-xs font-semibold tracking-widest text-[#E2C290] uppercase">
          OVERALL TAKEAWAY • CAREER READINESS
        </p>
        <h3 className="mb-4 font-serif text-2xl font-bold text-white">
          Translating Seminar Experience into Career Growth
        </h3>
        <p className="max-w-3xl text-base leading-relaxed text-slate-200">
          {closingParagraph}
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/15 pt-5 text-xs font-medium text-[#E2C290]">
          {competencyTags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
