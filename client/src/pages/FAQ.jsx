import { Link } from "react-router-dom";
import PublicNavbar from "../components/PublicNavbar";

const questions = [
  [
    "What is StudyZen?",
    "StudyZen brings AI-assisted notes generation, practice quizzes, and interview preparation together in one study workspace.",
  ],
  [
    "Do I need an account to use the study tools?",
    "Yes. Notes generation, saved courses, quizzes, and interview preparation are in the signed-in workspace. You can browse the public Home, Features, About, and FAQ pages without signing in.",
  ],
  [
    "Which file formats can I upload?",
    "For notes, StudyZen accepts PDF, DOCX, PPTX, and image files. Interview preparation also accepts plain-text TXT files. Uploads are limited to 20 MB.",
  ],
  [
    "How do I generate and save notes?",
    "Open Generate notes, upload a supported file or enter a prompt, then generate your notes. Use Save notes to keep them in your saved courses.",
  ],
  [
    "How do quizzes work?",
    "Choose one of your saved notes, select a difficulty, and generate a quiz to practise the material. Each generated quiz contains 10 questions.",
  ],
  [
    "What interview preparation can I create?",
    "You can prepare for an online assessment, technical interview, or HR round. Provide a target role, paste a job description, or upload one of the supported job-description files.",
  ],
  [
    "Can AI-generated content contain mistakes?",
    "AI-generated notes and practice answers may need review. Check important details against your course materials and other trusted sources.",
  ],
];

const FAQ = () => (
  <main className="min-h-screen bg-[#f5f4ed] font-sans text-[#18221f]">
    <PublicNavbar />

    <section className="mx-auto w-[calc(100%-36px)] max-w-[900px] py-14 md:w-[calc(100%-64px)] md:py-20">
      <p className="mb-5 text-[10px] font-bold uppercase tracking-[.15em] text-[#ef9450]">
        Help and answers
      </p>
      <h1 className="font-serif text-[clamp(42px,6vw,68px)] font-normal leading-[.98] tracking-[-.055em]">
        Frequently asked
        <br />
        <em className="text-[#e9914d]">questions.</em>
      </h1>
      <p className="mt-5 max-w-[560px] text-sm leading-7 text-[#68736c]">
        Find practical answers about using StudyZen&apos;s study tools and
        getting started.
      </p>

      <div className="mt-10 border-t border-[#d7dcd3]">
        {questions.map(([question, answer]) => (
          <details
            className="group border-b border-[#d7dcd3] py-5"
            key={question}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-lg tracking-[-.025em] marker:hidden sm:text-xl">
              <span>{question}</span>
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#d7dcd3] text-sm text-[#e9914d] transition group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-4 max-w-[720px] pr-12 text-xs leading-6 text-[#68736c]">
              {answer}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[4px] border border-[#d7dcd3] bg-white p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="font-serif text-xl tracking-[-.03em]">
            Ready to get started?
          </h2>
          <p className="mt-1 text-xs leading-5 text-[#68736c]">
            Head to your workspace to create notes and explore the study tools.
          </p>
        </div>
        <Link
          to="/noteGenerate"
          className="inline-flex shrink-0 items-center gap-3 rounded-[3px] bg-[#1b2925] px-4 py-3 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#2c403a]"
        >
          Start Learning <span aria-hidden="true">↗</span>
        </Link>
      </div>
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

export default FAQ;
