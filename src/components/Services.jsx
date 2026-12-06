import { Link } from "react-router-dom";

const services = [
  {
    title: "Full-stack web apps",
    desc: "Applications from small tools to complete systems, with a React front end and a Node.js back end.",
    items: ["React front end", "Express.js and Node.js API", "MongoDB data layer"],
  },
  {
    title: "Front-end interfaces",
    desc: "Responsive pages and components built in React and Tailwind CSS.",
    items: ["Component-based UI", "Responsive layouts", "API integration"],
  },
  {
    title: "Utilities and tools",
    desc: "Focused JavaScript apps such as generators, weather tools and dashboards.",
    items: ["QR and password tools", "Weather and data apps", "Client-side logic"],
  },
  {
    title: "Launch and upkeep",
    desc: "Deploying projects to Vercel, Netlify or GitHub Pages and fixing issues after release.",
    items: ["Deployment setup", "Bug fixes", "Feature updates"],
  },
];

const Services = () => {
  return (
    <section id="services" className="px-6 md:px-10 pt-24 pb-24 border-t border-black/10">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">§ 02 — Services</p>
          <h2 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
            /services
          </h2>
        </div>
        <div className="md:max-w-[320px]">
          <p className="font-grotesk text-[22px] leading-tight tracking-[-0.02em]">Something else in mind?</p>
          <p className="font-grotesk text-[22px] leading-tight tracking-[-0.02em] text-neutral-500">
            Let&apos;s talk.
          </p>
          <a
            href="#contact"
            className="mt-5 inline-flex h-10 items-center px-4 bg-spec-blue font-mono-ui text-[11px] uppercase tracking-wide text-white"
          >
            Get in touch →
          </a>
        </div>
      </div>

      <div className="mt-16 grid md:grid-cols-2 border-t border-l border-black/10">
        {services.map(({ title, desc, items }, i) => (
          <div key={title} className="p-8 md:p-10 border-r border-b border-black/10">
            <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">[ 0{i + 1} ]</p>
            <h3 className="mt-4 font-grotesk text-[28px] font-medium tracking-[-0.03em]">{title}</h3>
            <p className="mt-3 max-w-[48ch] text-[14px] leading-relaxed text-neutral-700">{desc}</p>
            <ul className="mt-6 font-mono-ui text-[12px] text-neutral-700">
              {items.map((item) => (
                <li key={item} className="py-1">
                  — {item}
                </li>
              ))}
            </ul>
            <Link
              to="/work"
              className="mt-6 inline-block font-mono-ui text-[11px] uppercase tracking-wide text-spec-blue hover:underline"
            >
              See projects →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
