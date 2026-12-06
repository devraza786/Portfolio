import PropTypes from "prop-types";

const ProjectCard = ({ imgSrc, title, tags, projectLink, className }) => {
  return (
    <a
      href={projectLink || "#"}
      target="_blank"
      rel="noreferrer"
      className={
        "block w-full md:w-60 bg-white border border-black/10 rounded-xl overflow-hidden shadow-[0_24px_48px_-24px_rgba(17,17,17,0.35)] transition-transform duration-300 hover:-translate-y-2 " +
        className
      }
    >
      <img src={imgSrc} alt={title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
      <div className="p-4">
        <p className="font-grotesk text-[16px] font-medium">{title}</p>
        <p className="mt-1 font-mono-ui text-[10px] uppercase tracking-wide text-neutral-500">{tags.join(" / ")}</p>
      </div>
    </a>
  );
};

ProjectCard.propTypes = {
  imgSrc: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  tags: PropTypes.array.isRequired,
  projectLink: PropTypes.string,
  className: PropTypes.string,
};

export default ProjectCard;
