import PropTypes from "prop-types";

export const ProjectMonogram = ({ title }) => {
  const initials = title
    .replace(/[^A-Za-z0-9\s]/g, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-neutral-50 font-grotesk text-[64px] font-medium leading-none tracking-[-0.04em] text-spec-ink"
    >
      {initials}
    </div>
  );
};

ProjectMonogram.propTypes = {
  title: PropTypes.string.isRequired,
};

const ProjectCard = ({ number, imgSrc, title, tags, projectLink, tint }) => {
  return (
    <a
      href={projectLink || "#"}
      target="_blank"
      rel="noreferrer"
      className={
        "group flex flex-col gap-4 p-4 border border-black/10 transition-colors hover:border-spec-ink " + tint
      }
    >
      <div className="flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-wide">
        <span>[ {number} ]</span>
        <span className="text-neutral-500 group-hover:text-spec-ink">
          Live{" "}
          <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none">
            ↗
          </span>
        </span>
      </div>
      <div className="aspect-[4/3] overflow-hidden border border-black/10 bg-white">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <ProjectMonogram title={title} />
        )}
      </div>
      <div>
        <p className="font-grotesk text-[22px] font-medium leading-tight tracking-[-0.02em]">{title}</p>
        <p className="mt-2 font-mono-ui text-[10px] uppercase tracking-wide text-neutral-500">{tags.join(" / ")}</p>
      </div>
    </a>
  );
};

ProjectCard.propTypes = {
  number: PropTypes.string.isRequired,
  imgSrc: PropTypes.string,
  title: PropTypes.string.isRequired,
  tags: PropTypes.array.isRequired,
  projectLink: PropTypes.string,
  tint: PropTypes.string,
};

export default ProjectCard;
