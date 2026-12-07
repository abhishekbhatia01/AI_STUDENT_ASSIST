import { Link } from "react-router-dom";
import PublicNavbar from "../components/PublicNavbar";

const challenges = [
  ["⌁", "Scattered study materials", "Keep course resources in different formats and places."],
  ["▤", "Long documents", "Turn lengthy material into notes that are easier to review."],
  ["◎", "Exam revision", "Create practice questions to revisit and check your understanding."],
  ["↗", "Interview preparation", "Build role- and job-description-based practice resources."],
  ["◷", "Time and focus", "Bring common study tasks together in one learning workspace."],
];

const features = [
  [
    "✦",
    "AI Notes Generation",
    "Generate structured notes from uploaded study material or a prompt.",
  ],
  [
    "▤",
    "Multi-Format Processing",
    "Extract text from PDFs, DOCX, PPTX, and images to prepare notes.",
  ],
  [
    "?",
    "Quiz Generation",
    "Create practice questions from saved notes and use them for revision.",
  ],
  [
    "◎",
    "Interview Preparation",
    "Generate practice questions and answers for a target role or job description.",
  ],
];

const steps = [
  [
    "01",
    "Upload study material",
    "Upload a supported document or image, or provide text as a prompt.",
  ],
  [
    "02",
    "Generate learning content",
    "Use AI assistance to create notes, quizzes, or interview practice material.",
  ],
  [
    "03",
    "Save and access",
    "Save notes and interview preparations to revisit them in your workspace.",
  ],
];

const technologies = [
  ["Frontend", "React.js", "Tailwind CSS"],
  ["Backend", "Node.js", "Express.js"],
  ["Database", "PostgreSQL", "Sequelize ORM"],
  ["AI integration", "Google Gemini API"],
  ["Document processing", "PDF", "DOCX", "PPTX", "Images"],
];

const About = () => (
  <main className="min-h-screen overflow-hidden bg-[#f5f4ed] font-sans text-[#18221f]">
    <PublicNavbar />

    <section className="mx-auto grid w-[calc(100%-36px)] max-w-[1160px] items-center gap-10 py-14 md:min-h-[500px] md:w-[calc(100%-64px)] md:grid-cols-[1fr_.9fr] md:gap-14 md:py-16">
      <div>
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[.15em] text-[#ef9450]">
          A clearer way to study
        </p>
        <h1 className="max-w-[620px] font-serif text-[clamp(42px,6vw,72px)] font-normal leading-[.98] tracking-[-.055em]">
          Making Learning
          <br />
          Simpler <em className="text-[#e9914d]">with AI</em>
        </h1>
        <p className="mt-6 max-w-[520px] text-sm leading-7 text-[#68736c]">
          StudyZen is an AI-powered learning platform designed to help students
          transform their study materials into structured notes, practice
          quizzes, and interview preparation resources.
        </p>
        <Link
          to="/noteGenerate"
          className="mt-7 inline-flex items-center gap-4 rounded-[3px] bg-[#1b2925] px-5 py-4 text-xs font-bold text-white shadow-lg shadow-[#1b2925]/10 transition hover:-translate-y-0.5 hover:bg-[#2c403a]"
        >
          Start Learning <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div
        className="relative mx-auto flex h-[300px] w-full max-w-[470px] items-center justify-center sm:h-[360px]"
        role="img"
        aria-label="Illustration of study notes with AI-assisted learning tools"
      >
        <div className="absolute h-[250px] w-[250px] rounded-full bg-[#e7ede0] sm:h-[310px] sm:w-[310px]" />
        <div className="absolute left-[8%] top-[20%] rotate-[-7deg] rounded-[3px] border border-[#d7d0bd] bg-[#efe6d1] p-5 shadow-[10px_12px_0_#d7b38233] sm:left-[12%] sm:p-7">
          <span className="text-[9px] font-bold uppercase tracking-[.14em] text-[#d78d50]">
            Study material
          </span>
          <div className="mt-5 grid w-28 gap-2 sm:w-36">
            <i className="h-1 w-full bg-[#d7cdb9]" />
            <i className="h-1 w-[82%] bg-[#d7cdb9]" />
            <i className="h-1 w-[92%] bg-[#d7cdb9]" />
          </div>
        </div>
        <div className="relative z-10 ml-10 w-[205px] rotate-[4deg] border border-[#d7d0bd] bg-[#fbfaf2] p-5 shadow-[12px_14px_0_#d7b38233] sm:ml-12 sm:w-[245px] sm:p-6">
          <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-[.12em] text-[#d78d50]">
            <span>StudyZen notes</span>
            <span aria-hidden="true">✦</span>
          </div>
          <h2 className="mt-8 font-serif text-[25px] leading-none tracking-[-.04em] sm:text-[30px]">
            Ideas, made
            <br />
            <em className="text-[#d78d50]">clearer.</em>
          </h2>
          <div className="my-5 h-px bg-[#d8d0bd]" />
          <div className="grid gap-2">
            <i className="h-1 w-full bg-[#e5e0d4]" />
            <i className="h-1 w-[78%] bg-[#e5e0d4]" />
            <i className="h-1 w-[90%] bg-[#e5e0d4]" />
          </div>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#e7ede0] px-3 py-1.5 text-[9px] font-bold text-[#68736c]">
            <span className="text-[#e9914d]" aria-hidden="true">✦</span>
            Notes · Quizzes · Practice
          </div>
        </div>
      </div>
    </section>

    <section className="border-y border-[#d7dcd3] bg-white/50">
      <div className="mx-auto grid w-[calc(100%-36px)] max-w-[1160px] gap-5 py-14 md:w-[calc(100%-64px)] md:grid-cols-[.65fr_1.35fr] md:gap-16 md:py-20">
        <div>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.15em] text-[#ef9450]">
            Our purpose
          </p>
          <h2 className="font-serif text-4xl font-normal tracking-[-.05em] md:text-5xl">
            About StudyZen
          </h2>
        </div>
        <p className="max-w-[680px] text-sm leading-7 text-[#68736c]">
          StudyZen aims to simplify the learning process by bringing essential
          study tools together in one platform. Students can upload their study
          materials, generate structured notes, create practice quizzes, and
          prepare for technical interviews using AI-powered assistance.
        </p>
      </div>
    </section>

    <section className="mx-auto w-[calc(100%-36px)] max-w-[1160px] py-16 md:w-[calc(100%-64px)] md:py-24">
      <p className="mb-4 text-[10px] font-bold uppercase tracking-[.15em] text-[#ef9450]">
        A more manageable study routine
      </p>
      <h2 className="max-w-[600px] font-serif text-[clamp(36px,5vw,54px)] font-normal leading-[1.02] tracking-[-.05em]">
        The challenges we help students work through.
      </h2>
      <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {challenges.map(([icon, title, description], index) => (
          <article
            key={title}
            className={`group rounded-[4px] border border-[#d7dcd3] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#efc18e] hover:shadow-[0_12px_30px_rgba(67,80,68,0.08)] ${index === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}
          >
            <span
              className="grid h-10 w-10 place-items-center rounded-full bg-[#fff7ec] text-lg text-[#e9914d] transition group-hover:bg-[#f8dfc5]"
              aria-hidden="true"
            >
              {icon}
            </span>
            <h3 className="mt-5 font-serif text-xl tracking-[-.03em]">
              {title}
            </h3>
            <p className="mt-2 text-xs leading-5 text-[#77827a]">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>

    <section className="bg-white/50">
      <div className="mx-auto w-[calc(100%-36px)] max-w-[1160px] py-16 md:w-[calc(100%-64px)] md:py-24">
        <p className="mb-4 text-[10px] font-bold uppercase tracking-[.15em] text-[#ef9450]">
          One learning workspace
        </p>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="max-w-[600px] font-serif text-[clamp(36px,5vw,54px)] font-normal leading-[1.02] tracking-[-.05em]">
            Tools for each step of your preparation.
          </h2>
          <p className="max-w-[340px] text-xs leading-6 text-[#68736c]">
            Use each feature on its own or bring them together as your study
            needs change.
          </p>
        </div>
        <div className="mt-9 grid gap-3 sm:grid-cols-2">
          {features.map(([icon, title, description], index) => (
            <article
              key={title}
              className="group rounded-[4px] border border-[#d7dcd3] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#efc18e] hover:shadow-[0_12px_30px_rgba(67,80,68,0.08)] sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#a0a9a0]">
                  0{index + 1}
                </span>
                <span className="text-xl text-[#e9914d]" aria-hidden="true">
                  {icon}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-[22px] tracking-[-.04em]">
                {title}
              </h3>
              <p className="mt-2 max-w-[420px] text-xs leading-5 text-[#77827a]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="mx-auto w-[calc(100%-36px)] max-w-[1160px] py-16 md:w-[calc(100%-64px)] md:py-24">
      <div className="grid gap-10 md:grid-cols-[.75fr_1.25fr] md:gap-16">
        <div>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.15em] text-[#ef9450]">
            A simple workflow
          </p>
          <h2 className="font-serif text-[clamp(36px,5vw,54px)] font-normal leading-[1.02] tracking-[-.05em]">
            How StudyZen works
          </h2>
          <p className="mt-4 max-w-[350px] text-xs leading-6 text-[#68736c]">
            Start with the material or goal you have. StudyZen helps turn it
            into something you can review and practise.
          </p>
        </div>
        <ol className="divide-y divide-[#d7dcd3] border-y border-[#d7dcd3]">
          {steps.map(([number, title, description]) => (
            <li
              key={number}
              className="grid gap-2 py-5 sm:grid-cols-[48px_1fr] sm:gap-4 sm:py-6"
            >
              <span className="text-[10px] font-bold text-[#e9914d]">
                {number}
              </span>
              <div>
                <h3 className="font-serif text-xl tracking-[-.03em]">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#77827a]">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="border-y border-[#d7dcd3] bg-white/50">
      <div className="mx-auto w-[calc(100%-36px)] max-w-[1160px] py-14 md:w-[calc(100%-64px)] md:py-20">
        <p className="mb-4 text-[10px] font-bold uppercase tracking-[.15em] text-[#ef9450]">
          Under the hood
        </p>
        <h2 className="font-serif text-[clamp(34px,4.5vw,48px)] font-normal tracking-[-.05em]">
          Technology behind StudyZen
        </h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {technologies.map(([category, ...items]) => (
            <article
              key={category}
              className="rounded-[4px] border border-[#d7dcd3] bg-white p-4"
            >
              <h3 className="text-[10px] font-bold uppercase tracking-[.12em] text-[#87908a]">
                {category}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {items.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-full bg-[#f5f4ed] px-2.5 py-1.5 text-[10px] font-semibold text-[#304039]"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-4 text-[10px] leading-5 text-[#87908a]">
          Images are supported for notes generation; PDF, DOCX, PPTX, and TXT
          files can be used for interview preparation.
        </p>
      </div>
    </section>

    <section className="bg-[#1b2925] px-[18px] py-14 text-white md:px-8 md:py-20">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-7 md:flex-row md:items-end">
        <div>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.15em] text-[#f2b16d]">
            StudyZen
          </p>
          <h2 className="max-w-[620px] font-serif text-[clamp(36px,5vw,58px)] font-normal leading-[1] tracking-[-.05em]">
            Make Your Learning More Organized
          </h2>
          <p className="mt-4 max-w-[470px] text-xs leading-6 text-white/65">
            Explore StudyZen and simplify the way you prepare, practice, and
            learn.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-4 rounded-[3px] bg-white px-5 py-4 text-xs font-bold text-[#18221f] transition hover:-translate-y-0.5 hover:bg-[#f2b16d]"
        >
          Get Started <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>

    <footer className="bg-[#1b2925] px-[18px] pb-6 text-white/55 md:px-8">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-3 border-t border-white/10 pt-5 text-[10px] sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} StudyZen. Made for curious minds.</span>
        <Link to="/" className="transition hover:text-white">
          Back to home ↑
        </Link>
      </div>
    </footer>
  </main>
);

export default About;
