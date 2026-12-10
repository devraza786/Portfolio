import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { works } from "../utils/Work";
import { services } from "../utils/Services";
import { stackGroups } from "../utils/Stack";
import { aboutExperience, aboutStats, milestones } from "../utils/Journey";

const monoLabel = "font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500";

const deckPose = [
  { tilt: -3, rise: 12, accent: "text-spec-green" },
  { tilt: 1.5, rise: -4, accent: "text-spec-blue" },
  { tilt: -1, rise: -10, accent: "text-spec-blue" },
  { tilt: 2.5, rise: -6, accent: "text-spec-green" },
  { tilt: -2.5, rise: 6, accent: "text-spec-orange" },
];

const SectionHeader = ({ label, title, to }) => (
  <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
    <div>
      <p className={monoLabel}>{label}</p>
      <h2 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(3.5rem,8vw,7rem)]">
        {title}
      </h2>
    </div>
    <Link to={to} className="font-mono-ui text-[11px] uppercase tracking-wide text-spec-blue hover:underline">
      View full page →
    </Link>
  </div>
);

SectionHeader.propTypes = {
  label: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  to: PropTypes.string.isRequired,
};

const faceBase =
  "deck-face flex flex-col p-4 overflow-hidden border border-[#d9dadd] font-body font-normal text-base leading-6 text-ink bg-magenta-soft shadow-2xl cursor-pointer";

const projectShape = PropTypes.shape({
  imgSrc: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  tags: PropTypes.array.isRequired,
  projectLink: PropTypes.string.isRequired,
});

const DeckFace = ({ project, index }) => {
  const { accent } = deckPose[index];
  const number = String(index + 1).padStart(2, "0");
  const host = new URL(project.projectLink).host;

  return (
    <div className={faceBase}>
      <div className="flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-wide">
        <span className="normal-case underline">{host}</span>
        <span>[ {number} ]</span>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden border border-black/10 bg-white">
        <img src={project.imgSrc} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
      </div>
      <div>
        <h3 className="font-grotesk text-[24px] font-medium leading-tight tracking-[-0.03em]">{project.title}</h3>
        <p className={`mt-2 font-mono-ui text-[10px] uppercase tracking-wide ${accent}`}>
          {project.tags.join(" / ")}
        </p>
      </div>
    </div>
  );
};

DeckFace.propTypes = {
  project: projectShape.isRequired,
  index: PropTypes.number.isRequired,
};

const DeckCard = ({ project, index }) => {
  const { tilt, rise } = deckPose[index];
  const style = { "--tilt": `${tilt}deg`, "--rise": `${rise}px`, "--z": index + 1 };

  return (
    <a
      href={project.projectLink}
      target="_blank"
      rel="noreferrer"
      aria-label={`Visit ${project.title} live site`}
      className="deck-card"
      style={style}
    >
      <DeckFace project={project} index={index} />
    </a>
  );
};

DeckCard.propTypes = {
  project: projectShape.isRequired,
  index: PropTypes.number.isRequired,
};

const SWIPE_THRESHOLD = 50;
const DRAG_TOLERANCE = 5;

const MobileDeck = ({ projects }) => {
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(null);
  const moved = useRef(false);
  const last = projects.length - 1;

  const goTo = (next) => setIndex(Math.min(Math.max(next, 0), last));

  const handlePointerDown = (e) => {
    startX.current = e.clientX;
    moved.current = false;
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > DRAG_TOLERANCE) moved.current = true;
    setDragX(dx);
  };

  const handlePointerEnd = () => {
    if (startX.current === null) return;
    startX.current = null;
    setDragging(false);
    setDragX(0);
    if (dragX <= -SWIPE_THRESHOLD) goTo(index + 1);
    else if (dragX >= SWIPE_THRESHOLD) goTo(index - 1);
  };

  const handleClickCapture = (e) => {
    if (moved.current) e.preventDefault();
  };

  const counter = (n) => String(n).padStart(2, "0");
  const arrowClass =
    "grid h-11 w-11 place-items-center border border-black/10 bg-white text-spec-ink disabled:opacity-30";

  return (
    <div className="md:hidden">
      <div
        className="touch-pan-y overflow-hidden"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
        onClickCapture={handleClickCapture}
      >
        <div
          className={`flex ${dragging ? "" : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"}`}
          style={{ transform: `translateX(calc(${-index * 100}% + ${dragX}px))` }}
        >
          {projects.map((project, i) => (
            <div key={project.title} className="w-full shrink-0 px-1 py-3">
              <a
                href={project.projectLink}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${project.title} live site`}
                className="relative block h-[400px]"
              >
                <DeckFace project={project} index={i} />
              </a>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <button type="button" aria-label="Previous project" disabled={index === 0} onClick={() => goTo(index - 1)} className={arrowClass}>
          <span className="material-symbols-rounded text-[20px]!">arrow_back</span>
        </button>
        <span className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">
          {counter(index + 1)} / {counter(projects.length)}
        </span>
        <button type="button" aria-label="Next project" disabled={index === last} onClick={() => goTo(index + 1)} className={arrowClass}>
          <span className="material-symbols-rounded text-[20px]!">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

MobileDeck.propTypes = {
  projects: PropTypes.arrayOf(projectShape).isRequired,
};

export const WorkPreview = () => (
  <section
    aria-labelledby="work-preview-heading"
    className="isolate border-t border-black/10 px-6 pt-8 pb-16 font-grotesk text-base leading-6 text-spec-ink cursor-crosshair transition-all md:px-14 md:pt-18 md:pb-36"
  >
    <div className="mb-9 flex items-end justify-between gap-4 max-[359px]:flex-col max-[359px]:items-start">
      <div>
        <p className={`mb-3 ${monoLabel}`}>01 — Featured projects</p>
        <h2
          id="work-preview-heading"
          className="m-0 font-medium leading-none tracking-[-0.03em] text-[44px] md:text-[72px]"
        >
          /work
        </h2>
      </div>
      <Link to="/work" className="font-mono-ui text-[11px] uppercase tracking-wide text-spec-blue underline">
        Show all {works.length} →
      </Link>
    </div>
    <div className="mt-4 md:mt-10">
      <div className="hidden md:block">
        <div className="featured-deck">
          {works.slice(0, deckPose.length).map((project, i) => (
            <DeckCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
      <MobileDeck projects={works.slice(0, deckPose.length)} />
    </div>
  </section>
);

const modelFills = [
  "var(--color-blue-soft)",
  "var(--color-green-soft)",
  "var(--color-orange-soft)",
  "var(--color-magenta-soft)",
];

const modelAccents = ["text-spec-blue", "text-spec-green", "text-spec-orange", "text-ink"];

const ModelCard = ({ title, desc, items, index }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.99) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 1 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const accent = modelAccents[index];

  return (
    <div
      ref={ref}
      className={`model-card p-5 md:p-8 ${inView ? "is-in" : ""}`}
      style={{ "--fill": modelFills[index], "--in-delay": `${(index % 2) * 110}ms` }}
    >
      <span className={`font-mono-ui text-[11px] font-semibold uppercase tracking-wide ${accent}`}>
        MODEL.0{index + 1}
      </span>
      <h3 className="mt-3.5 m-0 font-grotesk text-[22px] leading-[1.2] font-medium tracking-[-0.015em] md:text-[30px] md:leading-[1.1]">
        {title}
      </h3>
      <p className="mt-2.5 text-[14px] leading-[1.55] text-ink/75">{desc}</p>
      <div className="mt-5 border-t border-[#d9dadd] pt-4 dark:border-white/10">
        {items.map((item) => (
          <div key={item} className="mb-1.5 flex gap-2.5 font-mono-ui text-[11px] tracking-[0.02em]">
            <span className={accent}>›</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
      <Link
        to="/services"
        className={`mt-4 inline-block font-mono-ui text-[11px] tracking-[0.02em] underline ${accent}`}
      >
        {title.toUpperCase()} →
      </Link>
    </div>
  );
};

ModelCard.propTypes = {
  title: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  index: PropTypes.number.isRequired,
};

export const ServicesPreview = () => (
  <section
    id="services"
    className="services-section border-t border-[#d9dadd] bg-paper px-6 py-8 dark:border-white/10 dark:bg-[#0f0f10] md:px-14 md:py-18"
  >
    <div className="mb-8 flex items-end justify-between gap-4 max-[359px]:flex-col max-[359px]:items-start md:mb-12">
      <div>
        <p className="mb-3 font-mono-ui text-[11px] uppercase tracking-wide text-ink/60">§ 02 — Services</p>
        <h2 className="m-0 font-grotesk font-medium leading-none tracking-[-0.03em] text-[44px] md:text-[72px]">
          /services
        </h2>
      </div>
      <Link to="/services" className="font-mono-ui text-[11px] uppercase tracking-wide underline">
        View full page →
      </Link>
    </div>
    <div className="mb-8 grid gap-6 md:mb-10 md:grid-cols-2 md:items-center md:gap-14">
      <p className="max-w-[640px] text-[18px] leading-[1.45] text-ink/75 md:text-[20px]">
        Four core services below. Smaller work, like{" "}
        <span className="bg-green-soft px-1 text-spec-green">a landing page</span>, or{" "}
        <span className="bg-magenta-soft px-1 text-ink">a single custom feature</span>, fits here too.
      </p>
      <div className="md:text-right">
        <p className="mb-5 font-grotesk text-[24px] leading-[1.15] font-medium tracking-[-0.02em] md:text-[32px]">
          Something else in mind?
          <br />
          Let&apos;s talk it through.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 font-mono-ui text-[13px] md:justify-end">
          <Link to="/contact" className="inline-flex items-center max-[359px]:text-[12px]">
            <span className="bg-spec-blue px-[18px] py-4 text-[#ffffff]">→</span>
            <span className="bg-ink px-6 py-4 text-white max-[359px]:px-3">
              CONTACT ME
            </span>
          </Link>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 border border-[#d9dadd] bg-white dark:border-white/10 md:grid-cols-2">
      {services.map((service, i) => (
        <ModelCard
          key={service.title}
          title={service.title}
          desc={service.desc}
          items={service.items}
          index={i}
        />
      ))}
    </div>
  </section>
);

const stackColumns = [
  {
    title: "Languages & runtimes",
    text: "text-spec-blue",
    dot: "bg-spec-blue",
    groups: ["Programming languages"],
  },
  {
    title: "Frameworks & UI",
    text: "text-spec-green",
    dot: "bg-spec-green",
    groups: ["Front-end"],
  },
  {
    title: "Back-end & data",
    text: "text-spec-orange",
    dot: "bg-spec-orange",
    groups: ["Back-end", "Databases & cloud"],
  },
  {
    title: "Tools & workflow",
    text: "text-spec-ink",
    dot: "bg-spec-ink",
    groups: ["Tools & methods", "Developer tools"],
  },
];

export const StackPreview = () => (
  <section className="px-6 md:px-10 pt-24 pb-24 border-t border-black/10">
    <SectionHeader label="§ 05 — Tech stack" title="/stack" to="/stack" />
    <div className="mt-14 grid grid-cols-1 border border-[#d9dadd] bg-white md:grid-cols-4">
      {stackColumns.map(({ title, text, dot, groups }) => (
        <div
          key={title}
          className="px-5 py-6 border-black/10 max-md:border-b max-md:last:border-b-0 md:border-r md:last:border-r-0"
        >
          <p className={`font-mono-ui text-[10px] uppercase tracking-wide ${text}`}>{title}</p>
          {stackGroups
            .filter((group) => groups.includes(group.title))
            .map((group) => (
              <div key={group.title}>
                {groups.length > 1 && (
                  <p className="mt-6 font-mono-ui text-[10px] uppercase tracking-wide text-neutral-500">
                    {group.title}
                  </p>
                )}
                <ul className="mt-4">
                  {group.items.map(({ label }) => (
                    <li
                      key={label}
                      className="flex items-center justify-between py-3 border-b border-black/10 font-grotesk text-[17px]"
                    >
                      {label}
                      <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 ${dot}`} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      ))}
    </div>
  </section>
);

const aboutEducation = [
  { title: "MERN Stack Developer, Computer Science", detail: "Saylani Mass I.T. Training", period: "2023 to 2025" },
  { title: "Front-end development training", detail: "Simplilearn", period: "Completed September 2025" },
  { title: "Agentic AI training", detail: "Saylani", period: "Until July 2026" },
];

const AboutList = ({ heading, items }) => (
  <div>
    <p className={monoLabel}>{heading}</p>
    <ul className="mt-4 border-t border-black/10">
      {items.map(({ title, detail, period }) => (
        <li key={title} className="py-4 border-b border-black/10">
          <p className="font-grotesk text-[17px] font-medium tracking-[-0.01em] md:text-[18px]">{title}</p>
          <p className="mt-1 text-[14px] text-neutral-700">{detail}</p>
          <p className={`mt-2 ${monoLabel}`}>{period}</p>
        </li>
      ))}
    </ul>
  </div>
);

AboutList.propTypes = {
  heading: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      detail: PropTypes.string.isRequired,
      period: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export const AboutPreview = () => (
  <section className="px-6 md:px-10 pt-16 pb-16 md:pt-24 md:pb-24 border-t border-black/10">
    <SectionHeader label="§ 04 — About me" title="/about" to="/about" />
    <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
      <div className="md:col-span-2 lg:col-span-1">
        <p className={monoLabel}>Profile</p>
        <p className="mt-4 font-grotesk text-[26px] leading-snug tracking-[-0.02em] md:text-[34px]">
          Raza Ur Rehman, a MERN Stack Developer.
        </p>
        <p className="mt-6 max-w-[48ch] text-[15px] leading-relaxed text-neutral-700">
          Frontend and web developer specializing in responsive, high-performance interfaces with React.js and
          Next.js. Full-stack experience with Node.js, Express.js and MongoDB, building RESTful APIs and web
          applications.
        </p>
      </div>
      <AboutList heading="Experience" items={aboutExperience} />
      <AboutList heading="Education" items={aboutEducation} />
    </div>
    <div className="mt-14 grid grid-cols-2 border-y border-black/10">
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
    <p className={`mt-14 ${monoLabel}`}>Journey</p>
    <div className="mt-4 grid md:grid-cols-4 border-t border-l border-black/10">
      {milestones.map(({ step, title, desc, color }) => (
        <div key={step} className="p-6 md:p-8 border-r border-b border-black/10">
          <p className={`font-mono-ui text-[11px] uppercase tracking-wide ${color}`}>● {step}</p>
          <h3 className="mt-6 font-grotesk text-[26px] font-medium tracking-[-0.03em]">{title}</h3>
          <p className="mt-3 text-[14px] leading-relaxed text-neutral-700">{desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export const ContactPreview = () => (
  <section className="px-6 md:px-10 pt-24 pb-24 border-t border-black/10">
    <SectionHeader label="§ 06 — Contact" title="/contact" to="/contact" />
    <div className="mt-14 flex flex-col gap-8 border-t border-black/10 pt-10 md:flex-row md:items-end md:justify-between">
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
    </div>
  </section>
);
