import { Link } from "react-router-dom";
import PublicNavbar from "../components/PublicNavbar";

const features = [
  [
    "✦",
    "AI Notes Generation",
    "Generate structured study notes from uploaded material or text prompts. Focus the output with your own instructions, then save notes to your workspace.",
  ],
  [
    "▤",
    "Multi-Format Document Processing",
    "Extract text from PDF, DOCX, and PPTX documents, as well as images, when creating notes.",
  ],
  [
    "?",
    "Quiz Generation",
    "Create practice quizzes from saved notes, choose a difficulty, and use questions with explanations to check your understanding.",
  ],
  [
    "◎",
    "Interview Preparation",
    "Prepare for online assessments, technical interviews, or HR rounds using a target role or job description.",
  ],
];

const Features = () => (
  <main className="min-h-screen overflow-hidden bg-[#f5f4ed] font-sans text-[#18221f]">
    <PublicNavbar />

    <section className="mx-auto w-[calc(100%-36px)] max-w-[1160px] py-14 md:w-[calc(100%-64px)] md:py-20">
      <p className="mb-5 text-[10px] font-bold uppercase tracking-[.15em] text-[#ef9450]">
        Study tools, together
      </p>
      <div className="grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end md:gap-12">
        <h1 className="max-w-[680px] font-serif text-[clamp(42px,6vw,72px)] font-normal leading-[.98] tracking-[-.055em]">
          Everything you need to make study time more <em className="text-[#e9914d]">focused.</em>
        </h1>
        <p className="max-w-[430px] text-sm leading-7 text-[#68736c]">
          StudyZen brings note creation, practice quizzes, and interview
          preparation into one place. Choose the tool that fits what you are
          working on.
        </p>
      </div>
    </section>

    <section className="border-y border-[#d7dcd3] bg-white/50">
      <div className="mx-auto w-[calc(100%-36px)] max-w-[1160px] py-12 md:w-[calc(100%-64px)] md:py-16">
        <div className="grid gap-3 sm:grid-cols-2">
          {features.map(([icon, title, description], index) => (
            <article
              key={title}
              className="group rounded-[4px] border border-[#d7dcd3] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#efc18e] hover:shadow-[0_12px_30px_rgba(67,80,68,0.08)] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#a0a9a0]">
                  0{index + 1}
                </span>
                <span
                  className="grid h-10 w-10 place-items-center rounded-full bg-[#fff7ec] text-lg text-[#e9914d] transition group-hover:bg-[#f8dfc5]"
                  aria-hidden="true"
                >
                  {icon}
                </span>
              </div>
              <h2 className="mt-7 font-serif text-[24px] tracking-[-.04em]">
                {title}
              </h2>
              <p className="mt-3 max-w-[500px] text-xs leading-6 text-[#77827a]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="mx-auto flex w-[calc(100%-36px)] max-w-[1160px] flex-col items-start justify-between gap-6 py-14 md:w-[calc(100%-64px)] md:flex-row md:items-center md:py-20">
      <div>
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[.15em] text-[#ef9450]">
          Ready when you are
        </p>
        <h2 className="font-serif text-[clamp(34px,4.5vw,48px)] font-normal tracking-[-.05em]">
          Put your next study session in motion.
        </h2>
      </div>
      <Link
        to="/noteGenerate"
        className="inline-flex shrink-0 items-center gap-4 rounded-[3px] bg-[#1b2925] px-5 py-4 text-xs font-bold text-white shadow-lg shadow-[#1b2925]/10 transition hover:-translate-y-0.5 hover:bg-[#2c403a]"
      >
        Start Learning <span aria-hidden="true">↗</span>
      </Link>
    </section>

    <footer className="bg-[#1b2925] px-[18px] py-5 text-white/55 md:px-8">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-3 text-[10px] sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} StudyZen. Made for curious minds.</span>
        <Link to="/" className="transition hover:text-white">
          Back to home ↑
        </Link>
      </div>
    </footer>
  </main>
);

export default Features;
