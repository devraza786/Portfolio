import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const monoLabel = "font-mono-ui text-[11px] uppercase tracking-wide";

const tones = {
  blue: { wash: "var(--color-spec-lavender)", text: "text-spec-blue", chip: "bg-spec-lavender text-spec-blue" },
  green: { wash: "var(--color-spec-mint)", text: "text-spec-green", chip: "bg-spec-mint text-spec-green" },
  orange: { wash: "var(--color-spec-peach)", text: "text-spec-orange", chip: "bg-spec-peach text-spec-orange" },
};

const groups = [
  {
    label: "Full-stack builds",
    to: "/services",
    tone: "blue",
    rows: [
      {
        need: "I want a web app for my business",
        offer: "Full-stack build",
        lead: "React + Express",
        body: "A React front end with a Node.js and Express API behind it.",
        to: "/services",
      },
      {
        need: "I need a small, focused tool",
        offer: "Single-purpose app",
        lead: "Simple and fast",
        body: "A JavaScript app built around one job, with a clean interface.",
        to: "/services",
      },
    ],
  },
  {
    label: "APIs & responsive UI",
    to: "/stack",
    tone: "green",
    rows: [
      {
        need: "I need an API and a database",
        offer: "API and data layer",
        lead: "Planned first",
        body: "Express.js routes backed by MongoDB, with the data shape planned first.",
        to: "/stack",
      },
      {
        need: "I need a site that works on mobile",
        offer: "Responsive interface",
        lead: "Works on any screen",
        body: "Layouts built with React and Tailwind CSS.",
        to: "/work",
      },
    ],
  },
  {
    label: "Launch & hiring",
    to: "/contact",
    tone: "orange",
    rows: [
      {
        need: "I want something live quickly",
        offer: "Quick deployment",
        lead: "Live fast",
        body: "Deployment to Vercel, Netlify or GitHub Pages once the build is ready.",
        to: "/services",
      },
      {
        need: "I am hiring for an entry-level role",
        offer: "Developer hire",
        lead: "Open to work",
        body: "A developer who learns quickly and wants to grow with an experienced team.",
        to: "/about",
      },
    ],
  },
];

const headers = [
  ["01", "YOU HAVE"],
  ["02", "START WITH"],
  ["03", "LEADS TO"],
];

const cellBase = "px-4 py-3 border-b border-black/10 md:py-4.5";

const rowOffset = (index) => 2 + groups.slice(0, index).reduce((sum, group) => sum + group.rows.length, 0);

const DoorGroup = ({ group, index }) => {
  const { label, to, tone, rows } = group;
  const { wash, text, chip } = tones[tone];
  const style = { "--wash": wash, "--delay": `${index * 220}ms` };
  const gridRow = `${rowOffset(index)} / span ${rows.length}`;

  return (
    <div className="door-group contents">
      {rows.map((row) => (
        <Fragment key={row.need}>
          <Link to={row.to} className={`${cellBase} font-semibold md:border-r`}>
            {row.need}
          </Link>
          <Link to={row.to} tabIndex={-1} className={`${cellBase} text-right md:border-r md:text-left ${text}`}>
            {row.offer}
            <div className="mt-1.5 hidden text-[13px] leading-[1.5] font-normal text-neutral-700 md:block">
              <p className="text-spec-ink">
                <span className={`px-1 font-semibold ${chip}`}>{row.lead}</span>
              </p>
              <p className="mt-1">{row.body}</p>
            </div>
          </Link>
          <Link
            to={to}
            tabIndex={-1}
            style={style}
            className="door-cell col-span-2 block border-b border-black/10 px-4 py-3 font-mono-ui text-[11px] tracking-[0.02em] text-neutral-500 md:hidden"
          >
            {label}
          </Link>
        </Fragment>
      ))}
      <Link
        to={to}
        tabIndex={-1}
        style={{ ...style, gridColumn: 3, gridRow }}
        className="door-cell hidden items-center border-b border-black/10 px-4 py-4.5 font-mono-ui text-[11px] tracking-[0.02em] text-neutral-500 md:flex md:border-r"
      >
        {label}
      </Link>
      <Link
        to={to}
        tabIndex={-1}
        aria-hidden="true"
        style={{ ...style, gridColumn: 4, gridRow }}
        className="door-cell hidden items-center justify-center border-b border-black/10 text-neutral-500 md:flex"
      >
        <span className="door-arrow">→</span>
      </Link>
    </div>
  );
};

const Start = () => {
  const tableRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(tableRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="start-heading"
      className="border-b border-black/10 px-6 py-8 font-grotesk text-base leading-6 text-spec-ink cursor-crosshair md:px-14 md:py-18"
    >
      <div className="mb-9 flex items-end justify-between gap-4 max-[359px]:flex-col max-[359px]:items-start">
        <div>
          <p className={`${monoLabel} mb-3 text-neutral-500`}>§ 01 — START HERE</p>
          <h2 id="start-heading" className="m-0 text-[44px] leading-none font-medium tracking-[-0.03em] md:text-[72px]">
            /start
          </h2>
        </div>
        <Link to="/services" className={`${monoLabel} underline underline-offset-4`}>
          MORE DETAILS →
        </Link>
      </div>

      <div
        ref={tableRef}
        className={`door-table grid grid-cols-[1fr_auto] border border-black/10 text-[13px] md:grid-cols-[1.4fr_1.2fr_1.2fr_30px] ${
          visible ? "is-visible" : ""
        }`}
      >
        {headers.map(([number, label]) => (
          <div
            key={number}
            className="hidden border-b border-r border-black/10 bg-white px-4 py-3 font-mono-ui text-[11px] tracking-[0.02em] text-neutral-500 md:block"
          >
            <span className="font-semibold text-spec-ink">{number}</span> · {label}
          </div>
        ))}
        <div className="hidden border-b border-black/10 bg-white md:block" />

        {groups.map((group, index) => (
          <DoorGroup key={group.label} group={group} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Start;
