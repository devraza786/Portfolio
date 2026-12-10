import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { modelAccents, modelFills } from "../utils/modelPalette";

const ModelCard = ({ title, desc, items, index, children }) => {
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

  const paletteIndex = index % modelFills.length;
  const accent = modelAccents[paletteIndex];

  return (
    <div
      ref={ref}
      className={`model-card p-5 md:p-8 ${inView ? "is-in" : ""}`}
      style={{ "--fill": modelFills[paletteIndex], "--in-delay": `${(index % 2) * 110}ms` }}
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
      {children}
    </div>
  );
};

ModelCard.propTypes = {
  title: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  index: PropTypes.number.isRequired,
  children: PropTypes.node,
};

export default ModelCard;
