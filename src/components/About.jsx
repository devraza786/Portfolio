import { Link } from "react-router-dom";
import DownloadCv from "./DownloadCv";
import { aboutExperience, aboutStats, milestones } from "../utils/Journey";

const principles = [
  "Ship small pieces early, then improve them.",
  "Keep components simple and easy to read.",
  "Build for mobile first, then scale up.",
  "Learn the tools that make apps faster.",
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
    <div className="px-6 md:px-10 pt-16 pb-12">
      <section>
        <p className={monoLabel}>§ 04 — About me</p>
        <h1 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
          /about
        </h1>

        <div className="mt-10 grid gap-12 border-t border-black/10 pt-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <p className="font-grotesk text-[28px] leading-snug tracking-[-0.02em] md:text-[34px]">
              Frontend-focused MERN stack developer building responsive, high-performance web applications. Seeking experienced developer roles.
            </p>
            <p className="mt-8 max-w-[60ch] text-[15px] leading-relaxed text-neutral-700">
              Frontend and web developer specializing in responsive, high-performance interfaces with React.js and
              Next.js. Full-stack experience with Node.js, Express.js and MongoDB, building RESTful APIs and web
              applications.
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

        <div className="mt-10 grid grid-cols-2 border-y border-black/10">
          {aboutStats.map(({ value, caption }, i) => (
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

      <section className="mt-20">
        <p className={monoLabel}>§ 04.1 — Journey</p>
        <h2 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(3.5rem,8vw,7rem)]">
          /journey
        </h2>

        <div className="mt-10 grid md:grid-cols-4 border-t border-l border-black/10">
          {milestones.map(({ step, title, desc, color }) => (
            <div key={step} className="p-6 md:p-8 border-r border-b border-black/10">
              <p className={`font-mono-ui text-[11px] uppercase tracking-wide ${color}`}>● {step}</p>
              <h3 className="mt-6 font-grotesk text-[26px] font-medium tracking-[-0.03em]">{title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-neutral-700">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <p className={monoLabel}>§ 04.2 — Experience</p>
        <h2 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(3.5rem,8vw,7rem)]">
          /experience
        </h2>

        <div className="mt-10 border-t border-black/10">
          {aboutExperience.map(({ title, detail, period }) => (
            <div key={title} className="grid md:grid-cols-[1fr_1fr_1fr] gap-2 md:gap-6 py-5 border-b border-black/10">
              <p className="font-grotesk text-[18px] font-medium tracking-[-0.01em]">{title}</p>
              <p className="text-[14px] text-neutral-700">{detail}</p>
              <p className={monoLabel}>{period}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <p className={monoLabel}>§ 04.3 — Process</p>
        <h2 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(3.5rem,8vw,7rem)]">
          /process
        </h2>

        <div className="mt-10 border-t border-black/10">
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

      <section className="mt-20 flex flex-col gap-8 border-t border-black/10 pt-12 md:flex-row md:items-end md:justify-between">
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
