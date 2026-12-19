import { student } from "../data/portfolio";
import Assignments from "./Assignments";
import GuestReflection from "./GuestReflection";
import Introduction from "./Introduction";
import Profile from "./Profile";
import Reflection from "./Reflection";

const sectionClass =
  "flex min-h-[100svh] scroll-mt-24 flex-col justify-center px-4 py-16";

function HomeHero() {
  const [firstName, ...restOfName] = student.name.split(" ");
  const remainingName = restOfName.join(" ");
  const programLine = student.program.split(",")[0];

  return (
    <section className="grid min-h-[calc(100svh-6rem)] md:grid-cols-2">
      <div className="relative min-h-[58vh] bg-white md:min-h-full">
        <img
          src={student.photo.src}
          alt={student.photo.alt}
          className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
        />
      </div>

      <div className="flex min-h-[52vh] flex-col items-center justify-center bg-ice px-6 py-16 text-center text-navy sm:px-10 md:min-h-full md:py-20">
        <h1 className="max-w-full font-sans text-[clamp(2rem,4.6vw,3.6rem)] font-bold uppercase leading-[0.95] tracking-[0.04em]">
          <span className="block">{firstName}</span>
          <span className="mt-2 block">{remainingName}</span>
        </h1>

        <div className="mt-8 space-y-1 text-sm leading-relaxed sm:text-base">
          <p>{programLine}</p>
          <p>{student.university}</p>
          {/* <p>{student.course}</p> */}
        </div>

        <h3 className="mt-14 text-2xl font-semibold tracking-tight sm:mt-16 sm:text-3xl">
          {/* {student.committee} */}
          Passion Builds Success
        </h3>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <section
        id="introduction"
        className="flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-[#F4F0EA]"
      >
        <Introduction />
      </section>
      <section id="profile" className={sectionClass}>
        <div className="mx-auto w-full max-w-6xl">
          <Profile />
        </div>
      </section>
      <section
        id="reflection"
        className="min-h-[100svh] scroll-mt-24 bg-[#F4F0EA] px-6 py-16 md:py-24"
      >
        <Reflection />
      </section>
      <section
        id="guest-reflection"
        className="min-h-[100svh] scroll-mt-24 bg-[#F4F0EA] px-6 py-16 md:py-24"
      >
        <GuestReflection />
      </section>
      <section id="assignments" className={sectionClass}>
        <div className="mx-auto w-full max-w-6xl">
          <Assignments />
        </div>
      </section>
    </>
  );
}
