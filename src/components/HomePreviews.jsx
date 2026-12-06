import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { works } from "../utils/Work";
import { services } from "../utils/Services";
import { stackGroups } from "../utils/Stack";

const monoLabel = "font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500";

const deckPose = [
  { tilt: -3, rise: 12, tint: "bg-spec-mint", accent: "text-spec-green" },
  { tilt: 1.5, rise: -4, tint: "bg-white", accent: "text-spec-blue", flip: false },
  { tilt: -1, rise: -10, tint: "bg-spec-lavender", accent: "text-spec-blue" },
  { tilt: 2.5, rise: -6, tint: "bg-spec-mint", accent: "text-spec-green" },
  { tilt: -2.5, rise: 6, tint: "bg-spec-peach", accent: "text-spec-orange" },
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
  "deck-face flex flex-col p-4 overflow-hidden border border-[#d9dadd] font-grotesk text-base leading-6 text-spec-ink shadow-2xl cursor-pointer";

const DeckCard = ({ project, index }) => {
  const { tilt, rise, tint, accent, flip = true } = deckPose[index];
  const number = String(index + 1).padStart(2, "0");
  const host = new URL(project.projectLink).host;
  const style = { "--tilt": `${tilt}deg`, "--rise": `${rise}px`, "--z": index + 1 };

  return (
    <div className={flip ? "deck-card" : "deck-card deck-card-static"} style={style}>
      <div className="deck-inner">
        <div className={`${faceBase} ${tint}`}>
          <div className="flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-wide">
            <span className="normal-case underline">{host}</span>
            <span>[ {number} ]</span>
          </div>
          <div className="min-h-0 flex-1 overflow-hidden border border-black/10 bg-white">
            <img src={project.imgSrc} alt={project.title} loading="lazy" className="h-full w-full object-cover object-top" />
          </div>
          <div>
            <h3 className="font-grotesk text-[24px] font-medium leading-tight tracking-[-0.03em]">
              {flip ? (
                project.title
              ) : (
                <a
                  href={project.projectLink}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${project.title} live site`}
                  className="hover:underline"
                >
                  {project.title}
                </a>
              )}
            </h3>
            <p className={`mt-2 font-mono-ui text-[10px] uppercase tracking-wide ${accent}`}>
              {project.tags.join(" / ")}
            </p>
          </div>
        </div>
        {flip && (
          <div className={`${faceBase} deck-back bg-white`}>
            <div className="flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-wide">
              <span className={accent}>[ {number} ]</span>
              <span className="text-neutral-500">{host}</span>
            </div>
            <p className={`font-grotesk text-[24px] font-medium leading-tight tracking-[-0.03em] ${accent}`}>
              {project.title}
            </p>
            <div>
              <ul className="flex flex-wrap gap-2 font-mono-ui text-[10px] uppercase tracking-wide">
                {project.tags.map((tag) => (
                  <li key={tag} className="border border-black/10 px-2 py-1">
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                href={project.projectLink}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${project.title} live site`}
                className={`mt-6 inline-block font-mono-ui text-[11px] uppercase tracking-wide underline ${accent}`}
              >
                Visit live site →
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

DeckCard.propTypes = {
  project: PropTypes.shape({
    imgSrc: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    tags: PropTypes.array.isRequired,
    projectLink: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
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
    <div className="featured-deck mt-4 md:mt-10">
      {works.slice(0, deckPose.length).map((project, i) => (
        <DeckCard key={project.title} project={project} index={i} />
      ))}
    </div>
  </section>
);

export const ServicesPreview = () => (
  <section className="px-6 md:px-10 pt-24 pb-24 border-t border-black/10">
    <SectionHeader label="§ 02 — Services" title="/services" to="/services" />
    <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 border-t border-l border-black/10">
      {services.map(({ title, desc }, i) => (
        <div key={title} className="p-6 border-r border-b border-black/10">
          <p className={monoLabel}>[ 0{i + 1} ]</p>
          <h3 className="mt-4 font-grotesk text-[22px] font-medium tracking-[-0.03em]">{title}</h3>
          <p className="mt-3 text-[14px] leading-relaxed text-neutral-700">{desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export const StackPreview = () => (
  <section className="px-6 md:px-10 pt-24 pb-24 border-t border-black/10">
    <SectionHeader label="§ 05 — Tech stack" title="/stack" to="/stack" />
    <div className="mt-14 grid gap-10 md:grid-cols-3">
      {stackGroups.map(({ title, items }) => (
        <div key={title}>
          <p className="pb-3 border-b border-black/10 font-mono-ui text-[10px] uppercase tracking-wide text-neutral-500">
            {title}
          </p>
          <ul>
            {items.map((item) => (
              <li key={item} className="py-3 border-b border-black/10 font-grotesk text-[17px]">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export const AboutPreview = () => (
  <section className="px-6 md:px-10 pt-24 pb-24 border-t border-black/10">
    <SectionHeader label="§ 04 — About me" title="/about" to="/about" />
    <p className="mt-14 max-w-[32ch] font-grotesk text-[32px] leading-snug tracking-[-0.02em] md:text-[44px]">
      A self-motivated MERN Stack Developer, looking for an entry-level role where I can contribute and grow.
    </p>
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
