import { works } from "../utils/Work";
import ProjectCard from "./ProjectCard";

const tilts = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2"];

const Work = () => {
  return (
    <section id="work" className="px-6 md:px-10 pt-24 pb-28 border-t border-black/10">
      <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">§ 03 — Selected work</p>
      <h2 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
        /work
      </h2>

      <div className="mt-16 flex flex-col gap-8 md:flex-row md:justify-center md:gap-0 md:py-6">
        {works.map(({ imgSrc, title, tags, projectLink }, key) => (
          <ProjectCard
            key={key}
            imgSrc={imgSrc}
            title={title}
            tags={tags}
            projectLink={projectLink}
            className={`${tilts[key % tilts.length]} md:first:ml-0 md:-ml-6`}
          />
        ))}
      </div>
    </section>
  );
};

export default Work;
