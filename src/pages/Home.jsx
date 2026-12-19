import Assignments from "./Assignments";
import GuestReflection from "./GuestReflection";
import Hero from "./Hero";
import Introduction from "./Introduction";
import Reflection from "./Reflection";

const sectionClass =
  "flex min-h-[100svh] scroll-mt-24 flex-col justify-center px-4 py-16";

export default function Home() {
  return (
    <>
      <Hero />
      <section
        id="introduction"
        className="flex min-h-[100svh] scroll-mt-24 flex-col justify-center bg-[#F4F0EA]"
      >
        <Introduction />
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
        <span id="seminar-assignments" />
        <div className="mx-auto w-full max-w-6xl">
          <Assignments />
        </div>
      </section>
    </>
  );
}
