import { useState } from "react";
import { works } from "../utils/Work";
import ProjectCard from "./ProjectCard";

const tints = ["bg-spec-mint", "bg-spec-lavender", "bg-spec-peach"];
const filters = ["All", ...new Set(works.flatMap(({ tags }) => tags))];

const Work = () => {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? works : works.filter(({ tags }) => tags.includes(active));

  return (
    <section className="px-6 md:px-10 pt-16 pb-12">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">§ 03 — Selected work</p>
          <h1 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
            /work
          </h1>
        </div>
        <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">
          Showing {String(visible.length).padStart(2, "0")} of {String(works.length).padStart(2, "0")}
        </p>
      </div>

      <div role="group" aria-label="Filter projects by tag" className="mt-12 flex flex-wrap gap-2 font-mono-ui text-[11px] uppercase tracking-wide">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
            className={
              "h-8 px-3 border border-black/10 transition-colors " +
              (active === filter ? "bg-spec-ink text-white" : "bg-white text-neutral-600 hover:text-spec-ink")
            }
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => {
          const index = works.indexOf(project);
          return (
            <ProjectCard
              key={project.title}
              number={String(index + 1).padStart(2, "0")}
              imgSrc={project.imgSrc}
              title={project.title}
              tags={project.tags}
              projectLink={project.projectLink}
              tint={tints[index % tints.length]}
            />
          );
        })}
      </div>
    </section>
  );
};

export default Work;
