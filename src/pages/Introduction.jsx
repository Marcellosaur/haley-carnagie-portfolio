import { student } from "../data/portfolio";

const events = [
  { date: "Oct 31", name: "Walkathon" },
  { date: "Nov 14–15", name: "Graduation Popup" },
  { date: "Nov 26–27", name: "Cake Sale" },
];

export default function Introduction() {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 md:py-24 lg:grid-cols-12 lg:gap-14">
      <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
        <div className="relative">
          <div className="rounded-2xl border border-[#DCD2C4] bg-[#E8E0D5] p-3 shadow-[0_18px_40px_rgba(30,41,59,0.08)]">
            <img
              src={student.photo.src}
              alt={student.photo.alt}
              className="aspect-[4/5] w-full rounded-xl object-cover object-top"
            />
          </div>
          <p className="absolute bottom-6 left-1/2 w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 rounded-full border border-[#DCD2C4] bg-[#F4F0EA] px-3 py-2 text-center text-xs font-semibold tracking-wide text-[#1E293B] shadow-[0_8px_20px_rgba(30,41,59,0.12)] sm:text-sm">
            Logistics Committee • Permits & Comms
          </p>
        </div>
      </div>

      <div className="text-left lg:col-span-7">
        <p className="text-xs font-semibold tracking-widest text-[#8B5A2B] uppercase">
          PORTFOLIO INTRODUCTION • HRM & INTERNATIONAL BUSINESS
        </p>
        <h2 className="mt-3 font-serif text-4xl text-[#1E293B] md:text-5xl">
          Hi, I’m Haley Jade Carnagie.
        </h2>
        <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-[#1E293B]">
          Final-year Business Administration student specializing in Human Resource
          Management & International Business.
        </p>
        <div className="mt-5 max-w-[65ch] space-y-4 text-base leading-relaxed text-[#334155]">
          <p>
            This portfolio records my contribution to the HRM/AISM Seminar 1
            course, where students collaborate, plan events, and work toward a
            shared financial target.
          </p>
          <p>
            On the Logistics Committee, I managed inter-departmental
            communications and coordinated permits so they were signed and
            delivered to the necessary departments.
          </p>
          <p>
            That work developed my teamwork, accountability, and event-planning
            skills, which this portfolio traces through the seminar’s three
            major fundraisers.
          </p>
        </div>

        <div className="mt-8 border-t border-[#DCD2C4] pt-6">
          <p className="font-serif text-2xl font-bold text-[#1E293B]">$3.5M+</p>
          <p className="mt-1 text-sm text-[#334155]">
            Combined Event Fundraising Target
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {events.map((event) => (
              <li
                key={event.name}
                className="rounded-xl border border-[#DCD2C4] bg-[#E8E0D5]/60 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5A2B] hover:bg-[#E8E0D5]"
              >
                <p className="text-xs font-semibold tracking-widest text-[#8B5A2B] uppercase">
                  {event.date}
                </p>
                <p className="mt-1 font-semibold text-[#1E293B]">{event.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
