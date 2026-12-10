import { Link } from "react-router-dom";
import { services } from "../utils/Services";
import ModelCard from "./ModelCard";
import { getModelAccent } from "../utils/modelPalette";

const Services = () => {
  return (
    <div className="px-6 md:px-10 pt-16 pb-12">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">§ 02 — Services</p>
          <h1 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
            /services
          </h1>
        </div>
        <div className="md:max-w-[320px]">
          <p className="font-grotesk text-[22px] leading-tight tracking-[-0.02em]">Something else in mind?</p>
          <p className="font-grotesk text-[22px] leading-tight tracking-[-0.02em] text-neutral-500">
            Let&apos;s talk.
          </p>
          <Link
            to="/contact"
            className="mt-5 inline-flex h-10 items-center px-4 bg-spec-blue font-mono-ui text-[11px] uppercase tracking-wide text-white"
          >
            Get in touch →
          </Link>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 border border-[#d9dadd] bg-white dark:border-white/10 md:grid-cols-2">
        {services.map(({ title, desc, items }, i) => (
          <ModelCard key={title} title={title} desc={desc} items={items} index={i}>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                to="/work"
                className={`font-mono-ui text-[11px] tracking-[0.02em] underline ${getModelAccent(i)}`}
              >
                See projects →
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-10 items-center px-4 bg-spec-blue font-mono-ui text-[11px] uppercase tracking-wide text-white"
              >
                Start a project →
              </Link>
            </div>
          </ModelCard>
        ))}
      </div>
    </div>
  );
};

export default Services;
