const aboutItem = [
  { label: "Projects done", number: "5" },
  { label: "Years of experience", number: "1" },
];

const About = () => {
  return (
    <section id="about" className="px-6 md:px-10 pt-24 pb-24 border-t border-black/10">
      <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">§ 04 — About me</p>
      <h2 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
        /about
      </h2>

      <div className="mt-14 grid gap-10 md:grid-cols-[1fr_1.6fr] md:gap-16">
        <div className="flex flex-col justify-between gap-10 p-8 bg-spec-ink text-white">
          <img src="/images/logo.svg" width={25} height={25} alt="" className="w-8 h-auto" />
          <div className="flex flex-wrap gap-10">
            {aboutItem.map(({ label, number }) => (
              <div key={label}>
                <p className="font-grotesk text-[64px] font-medium leading-none tracking-[-0.04em]">
                  {number}
                  <span className="text-spec-blue">+</span>
                </p>
                <p className="mt-3 font-mono-ui text-[10px] uppercase tracking-wide text-neutral-400">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="font-grotesk text-[28px] leading-snug tracking-[-0.02em] md:text-[34px]">
            A self-motivated MERN Stack Developer, looking for an entry-level role where I can contribute and grow.
          </p>
          <p className="mt-8 max-w-[60ch] text-[15px] leading-relaxed text-neutral-700">
            I work with MongoDB, Express.js, React.js and Node.js, and enjoy building dynamic web apps, from small
            projects to full-stack systems. I keep exploring new technologies to improve performance and user
            experience.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex h-10 items-center px-4 bg-spec-ink font-mono-ui text-[11px] uppercase tracking-wide text-white"
          >
            Contact me →
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
