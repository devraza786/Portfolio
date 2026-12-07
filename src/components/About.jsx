import { Link } from "react-router-dom";
import DownloadCv from "./DownloadCv";

const stats = [
  { value: "4", caption: "Work experiences" },
  { value: "5", caption: "Projects shipped" },
];

const principles = [
  "Ship small pieces early, then improve them.",
  "Keep components simple and easy to read.",
  "Build for mobile first, then scale up.",
  "Learn the tools that make apps faster.",
];

const milestones = [
  { step: "01", title: "Foundations", desc: "Front-end development training at Simplilearn, completed September 2025.", color: "text-spec-blue" },
  { step: "02", title: "MERN stack", desc: "MERN Stack Developer, Computer Science, at Saylani Mass I.T. Training, 2023 to 2025.", color: "text-spec-green" },
  { step: "03", title: "Experience", desc: "Front-end and web developer roles from October 2025 at CodeAlpha, DevelopersHub and Linkage, plus an administrative role at Al Munaf Traders from February 2025.", color: "text-spec-orange" },
  { step: "04", title: "Next", desc: "Agentic AI training at Saylani until July 2026, and an experienced developer role where I can contribute.", color: "text-spec-ink" },
];

const process = [
  { step: "01", title: "Discover", desc: "Understand the goal, the users and the must-have features first.", tag: "Scope" },
  { step: "02", title: "Design", desc: "Plan the data model and API routes, then sketch the interface.", tag: "MongoDB / Express" },
  { step: "03", title: "Build", desc: "Develop the React front end and Node.js back end in small steps.", tag: "React / Node" },
  { step: "04", title: "Test", desc: "Check the main flow on desktop and mobile, then fix what I find.", tag: "Testing" },
  { step: "05", title: "Launch", desc: "Deploy to Vercel, Netlify or GitHub Pages and fix issues after release.", tag: "Deployment" },
];

const monoLabel = "font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500";

const About = () => {
  return (
    <div className="px-6 md:px-10 pt-28 pb-24">
      <section>
        <p className={monoLabel}>§ 04 — About me</p>
        <h1 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
          /about
        </h1>

        <div className="mt-14 grid gap-12 border-t border-black/10 pt-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <p className="font-grotesk text-[28px] leading-snug tracking-[-0.02em] md:text-[34px]">
              A self-motivated MERN Stack Developer, seeking experienced developer roles where I can contribute and grow.
            </p>
            <p className="mt-8 max-w-[60ch] text-[15px] leading-relaxed text-neutral-700">
              I build responsive user interfaces and RESTful APIs with Neon, Express.js, React.js and Node.js, from
              small projects to full-stack systems. I also work with Next.js and TanStack for modern web applications.
            </p>
            <div className="mt-10">
              <DownloadCv />
            </div>
          </div>

          <div>
            <p className={monoLabel}>Principles</p>
            <ul className="mt-4 border-t border-black/10">
              {principles.map((principle) => (
                <li key={principle} className="py-3 border-b border-black/10 font-grotesk text-[17px] tracking-[-0.01em]">
                  {principle}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 border-y border-black/10">
          {stats.map(({ value, caption }, i) => (
            <div
              key={caption}
              className={"flex flex-col gap-3 py-8 px-4 md:px-8 " + (i > 0 ? "border-l border-black/10" : "")}
            >
              <p className="font-grotesk text-[64px] font-medium leading-none tracking-[-0.04em]">{value}</p>
              <p className={monoLabel}>{caption}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-32">
        <p className={monoLabel}>§ 04.1 — Journey</p>
        <h2 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(3.5rem,8vw,7rem)]">
          /journey
        </h2>

        <div className="mt-14 grid md:grid-cols-4 border-t border-l border-black/10">
          {milestones.map(({ step, title, desc, color }) => (
            <div key={step} className="p-6 md:p-8 border-r border-b border-black/10">
              <p className={`font-mono-ui text-[11px] uppercase tracking-wide ${color}`}>● {step}</p>
              <h3 className="mt-6 font-grotesk text-[26px] font-medium tracking-[-0.03em]">{title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-neutral-700">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-32">
        <p className={monoLabel}>§ 04.2 — Process</p>
        <h2 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(3.5rem,8vw,7rem)]">
          /process
        </h2>

        <div className="mt-14 border-t border-black/10">
          <div className="max-md:hidden grid grid-cols-[0.5fr_1fr_2fr_1fr] gap-6 py-3 border-b border-black/10 font-mono-ui text-[10px] uppercase tracking-wide text-neutral-500">
            <span>Step</span>
            <span>Phase</span>
            <span>What happens</span>
            <span>Tools</span>
          </div>
          {process.map(({ step, title, desc, tag }) => (
            <div
              key={step}
              className="grid md:grid-cols-[0.5fr_1fr_2fr_1fr] gap-2 md:gap-6 py-5 border-b border-black/10"
            >
              <p className="font-mono-ui text-[11px] uppercase tracking-wide text-spec-blue">[ {step} ]</p>
              <p className="font-grotesk text-[18px] font-medium">{title}</p>
              <p className="text-[14px] leading-relaxed text-neutral-700">{desc}</p>
              <p className={monoLabel}>{tag}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-32 flex flex-col gap-8 border-t border-black/10 pt-12 md:flex-row md:items-end md:justify-between">
        <p className="font-grotesk text-[32px] leading-tight tracking-[-0.03em] md:text-[44px]">
          Have a project in mind?
          <br />
          <span className="text-neutral-500">Let&apos;s talk.</span>
        </p>
        <Link
          to="/contact"
          className="inline-flex h-11 items-center px-5 bg-spec-blue font-mono-ui text-[11px] uppercase tracking-wide text-white"
        >
          Contact me →
        </Link>
      </section>
    </div>
  );
};

export default About;
