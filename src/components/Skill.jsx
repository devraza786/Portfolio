import { skillItem } from "../utils/Skill";

const groups = [
  { title: "Languages & markup", items: ["HTML5", "CSS", "JavaScript"] },
  { title: "Frameworks & libraries", items: ["React", "ExpressJS", "TailwindCSS"] },
  { title: "Platform & data", items: ["NodeJS", "MongoDB"] },
];

const Skill = () => {
  return (
    <section id="stack" className="px-6 md:px-10 pt-24 pb-24 border-t border-black/10">
      <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">§ 05 — Tech stack</p>
      <h2 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
        /stack
      </h2>

      <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0">
        {groups.map(({ title, items }, i) => (
          <div key={title} className={"md:px-6 " + (i > 0 ? "md:border-l border-black/10" : "md:pl-0")}>
            <p className="pb-3 border-b border-black/10 font-mono-ui text-[10px] uppercase tracking-wide text-neutral-500">
              {title}
            </p>
            <ul>
              {items.map((label) => {
                const skill = skillItem.find((s) => s.label === label);
                return (
                  <li
                    key={label}
                    className="flex items-center justify-between py-3 border-b border-black/10 font-grotesk text-[17px]"
                  >
                    <span>{label}</span>
                    <span className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">
                      {skill?.desc.trim()}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skill;
