import { student } from "../data/portfolio";

export default function Profile() {
  return (
    <article className="mx-auto max-w-3xl">
      <h1 className="font-serif text-3xl text-navy">Updated LinkedIn Profile</h1>
      <div className="mt-6 rounded-3xl border border-line bg-card p-6 shadow-sm">
        <img
          src={student.photo.src}
          alt={student.photo.alt}
          className="h-28 w-28 rounded-full object-cover"
        />
        <h2 className="mt-4 font-serif text-2xl text-navy">{student.name}</h2>
        <p className="mt-2 text-lg leading-relaxed">{student.program}</p>
        <p className="mt-2 text-base">Student ID: {student.id}</p>
        <a
          href={student.linkedin}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex rounded-md bg-navy px-4 py-3 text-base font-semibold text-white no-underline hover:bg-pine"
        >
          Open LinkedIn profile
        </a>
        <p className="mt-4 break-all text-base">
          <a href={student.linkedin} target="_blank" rel="noreferrer">
            {student.linkedin}
          </a>
        </p>
      </div>
    </article>
  );
}
