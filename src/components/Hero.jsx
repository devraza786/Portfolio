import { Link } from "react-router-dom";
import DownloadCv from "./DownloadCv";

const stats = [
  { label: "Roles", value: "4", suffix: "+", caption: "Work experiences", color: "text-spec-ink" },
  { label: "Projects", value: "5", suffix: "+", caption: "Web apps shipped", color: "text-spec-blue" },
  { label: "Certs", value: "3", suffix: "+", caption: "Certifications", color: "text-spec-green" },
  { label: "Languages", value: "3", suffix: "+", caption: "English, Urdu, German", color: "text-spec-orange" },
  { label: "Education", value: "3", suffix: "+", caption: "Education and training", color: "text-spec-ink" },
];

const monoLabel = "font-mono-ui text-[11px] uppercase tracking-wide";

const Hero = () => {
  return (
    <section className="bg-white text-spec-ink pt-11">
      <div className="spec-grid-lines relative">
        <div className="absolute left-0 bottom-12 hidden md:flex flex-col gap-[7px]" aria-hidden="true">
          <span className="w-1 h-[27px] bg-spec-orange" />
          <span className="w-1 h-[27px] bg-spec-blue" />
          <span className="w-1 h-[27px] bg-spec-green" />
        </div>

        <div className="relative z-10 px-6 py-8 md:px-14 md:py-20 font-grotesk text-base leading-6 text-spec-ink cursor-crosshair transition-all">
          <p className={`${monoLabel} mb-8 text-neutral-500`}>§ 00 — Raza Ur Rehman</p>
          <div className="grid gap-10 lg:grid-cols-[3fr_1fr] lg:gap-20">
            <h1 className="m-0 font-medium leading-[0.94] tracking-[-0.04em] text-[48px] md:text-[96px] lg:text-[120px]">
              MERN Stack
              <br />
              Developer.
              <br />
              <span className="text-[24px] md:text-[48px] lg:text-[60px]">Building dynamic web apps</span>
            </h1>
            <div className="border-l border-black/10 pl-6 lg:ml-2">
              <p className={`${monoLabel} text-neutral-500`}>Abstract</p>
              <p className="mt-3 text-[14px] leading-[1.6]">
                Self-motivated MERN Stack Developer building responsive interfaces and RESTful APIs with React.js,
                Node.js, Express.js and MongoDB. I am looking for an entry-level role where I can contribute and grow.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="flex w-full items-center font-mono-ui text-[12px] md:inline-flex md:w-auto"
                >
                  <span className="bg-spec-blue px-3.5 py-3 text-white">→</span>
                  <span className="flex-1 bg-spec-ink px-4.5 py-3 text-center text-white md:flex-none">CONTACT ME</span>
                </Link>
                <DownloadCv />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 border-y border-black/10">
        {stats.map(({ label, value, suffix, caption, color }, i) => (
          <div
            key={label}
            className={
              "flex flex-col items-center text-center px-3 py-8 border-black/10 md:border-r md:last:border-r-0 " +
              (i % 2 === 0 ? "max-md:border-r " : "") +
              (i < 4 ? "max-md:border-b " : "") +
              (i === 4 ? "max-md:col-span-2" : "")
            }
          >
            <span className={`${monoLabel} text-[10px] font-medium ${color}`}>{label}</span>
            <span className={`mt-4 leading-none tracking-[-0.03em] text-[clamp(2.5rem,4vw,3.75rem)] ${color}`}>
              {value}
              {suffix && <span className="text-[0.5em] tracking-normal">{suffix}</span>}
            </span>
            <span className={`mt-4 ${monoLabel} text-[10px] text-neutral-500`}>{caption}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
