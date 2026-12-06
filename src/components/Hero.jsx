const stats = [
  { label: "Years", value: "12", suffix: "", caption: "Years in operation", color: "text-spec-ink" },
  { label: "Clients", value: "50", suffix: "+", caption: "Clients shipped", color: "text-spec-blue" },
  { label: "Users", value: "250", suffix: "K", caption: "Daily active users", color: "text-spec-green" },
  { label: "Countries", value: "10", suffix: "+", caption: "Countries served", color: "text-spec-orange" },
  { label: "Verticals", value: "20", suffix: "+", caption: "Industry verticals", color: "text-spec-ink" },
];

const monoLabel = "font-mono-ui text-[11px] uppercase tracking-wide";

const Hero = () => {
  return (
    <section className="bg-white text-spec-ink font-grotesk pt-11">
      <div className="spec-grid-lines relative lg:grid lg:grid-cols-12">
        <div className="absolute left-0 bottom-12 hidden md:flex flex-col gap-[7px]" aria-hidden="true">
          <span className="w-1 h-[27px] bg-spec-orange" />
          <span className="w-1 h-[27px] bg-spec-blue" />
          <span className="w-1 h-[27px] bg-spec-green" />
        </div>

        <div className="lg:col-span-9 px-6 md:px-10 pt-12 lg:pt-[70px] pb-10 lg:pb-11">
          <p className={`${monoLabel} text-neutral-500`}>§ 00 — Studio specification</p>
          <h1 className="mt-6 font-medium leading-[1.06] tracking-[-0.035em] text-[clamp(2.75rem,5.4vw,5.5rem)]">
            A full-stack
            <br />
            engineering studio
          </h1>
          <p className="mt-6 lg:mt-9 font-normal tracking-[-0.03em] leading-none text-[clamp(1.75rem,2.6vw,2.4rem)]">
            Shipping since 2014
          </p>
        </div>

        <div className="lg:col-span-3 px-6 md:px-10 lg:px-5 pb-12 lg:pt-[96px] lg:pb-0">
          <p className={`${monoLabel} text-[10px] text-neutral-500`}>Abstract</p>
          <p className="mt-2.5 text-[13px] leading-[1.55] text-neutral-700 max-w-[300px]">
            Raza designs, builds, and operates custom web applications for product teams in 20+ verticals. Small senior
            teams, weekly demos, production on a known date.
          </p>
          <a
            href="#contact"
            className="mt-5 inline-flex h-8 items-stretch font-mono-ui text-[10px] uppercase tracking-wide text-white"
          >
            <span className="grid place-items-center w-[26px] bg-spec-blue">→</span>
            <span className="flex items-center px-3 bg-spec-ink">Request proposal</span>
          </a>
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
