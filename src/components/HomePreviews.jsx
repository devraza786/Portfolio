import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import { works } from "../utils/Work";
import { services } from "../utils/Services";
import { stackGroups } from "../utils/Stack";

const tints = ["bg-spec-mint", "bg-spec-lavender", "bg-spec-peach"];
const monoLabel = "font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500";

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

export const WorkPreview = () => (
  <section className="px-6 md:px-10 pt-24 pb-24 border-t border-black/10">
    <SectionHeader label="§ 03 — Selected work" title="/work" to="/work" />
    <div className="mt-14 grid gap-4 md:grid-cols-3">
      {works.slice(0, 3).map((project, i) => (
        <ProjectCard
          key={project.title}
          number={String(i + 1).padStart(2, "0")}
          imgSrc={project.imgSrc}
          title={project.title}
          tags={project.tags}
          projectLink={project.projectLink}
          tint={tints[i % tints.length]}
        />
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
