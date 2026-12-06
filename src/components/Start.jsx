const rows = [
  {
    need: "I want a web app for my business",
    approach: "A full-stack build with a React front end and a Node.js and Express API.",
    tags: "React / Node / Express",
  },
  {
    need: "I need a small, focused tool",
    approach: "A single-purpose JavaScript app with a simple, fast interface.",
    tags: "JavaScript / API",
  },
  {
    need: "I need an API and a database",
    approach: "Express.js routes backed by MongoDB, with the data shape planned first.",
    tags: "Express / MongoDB",
  },
  {
    need: "I need a site that works on mobile",
    approach: "Responsive layouts built with React and Tailwind CSS.",
    tags: "React / Tailwind",
  },
  {
    need: "I want something live quickly",
    approach: "Deployment to Vercel, Netlify or GitHub Pages once the build is ready.",
    tags: "Deployment",
  },
  {
    need: "I am hiring for an entry-level role",
    approach: "A developer who learns quickly and wants to grow with an experienced team.",
    tags: "Open to work",
  },
];

const Start = () => {
  return (
    <section className="px-6 md:px-10 pt-24 pb-24 border-t border-black/10">
      <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">§ 01 — Start here</p>
      <h2 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
        /start
      </h2>

      <div className="mt-14 border-t border-black/10">
        <div className="max-md:hidden grid grid-cols-[1fr_1.4fr_0.8fr] gap-6 py-3 border-b border-black/10 font-mono-ui text-[10px] uppercase tracking-wide text-neutral-500">
          <span>I need to</span>
          <span>What I do</span>
          <span>Stack</span>
        </div>
        {rows.map(({ need, approach, tags }) => (
          <div
            key={need}
            className="grid md:grid-cols-[1fr_1.4fr_0.8fr] gap-2 md:gap-6 py-5 border-b border-black/10"
          >
            <p className="font-grotesk text-[17px] font-medium">{need}</p>
            <p className="text-[14px] leading-relaxed text-neutral-700">{approach}</p>
            <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">{tags}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Start;
