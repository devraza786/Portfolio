import { stackGroups } from "../utils/Stack";

const Skill = () => {
  return (
    <div className="px-6 md:px-10 pt-16 pb-12">
      <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">§ 05 — Tech stack</p>
      <h1 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
        /stack
      </h1>

      <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-x-0 md:gap-y-14">
        {stackGroups.map(({ title, items }, i) => (
          <div key={title} className={"md:px-6 " + (i % 3 > 0 ? "md:border-l border-black/10" : "md:pl-0")}>
            <p className="pb-3 border-b border-black/10 font-mono-ui text-[10px] uppercase tracking-wide text-neutral-500">
              {title}
            </p>
            <ul>
              {items.map(({ label, desc }) => (
                <li
                  key={label}
                  className="flex items-center justify-between gap-4 py-3 border-b border-black/10 font-grotesk text-[17px]"
                >
                  <span>{label}</span>
                  <span className="text-right font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">
                    {desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skill;
