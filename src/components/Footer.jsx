import { Link } from "react-router-dom";
import { sitemap, socials } from "../utils/Footer";

const details = [
  { label: "Email", value: "dev.razaurrehaman@gmail.com", href: "mailto:dev.razaurrehaman@gmail.com" },
  { label: "Availability", value: "Seeking experienced developer roles" },
  { label: "Focus", value: "MERN stack developer" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-[#ffffff]">
      <section id="contact" className="px-6 md:px-10 pt-20 pb-16 md:pt-24 md:pb-20">
        <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">§ 06 — Initiate contact</p>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:items-end">
          <div className="min-w-0">
            <h2 className="font-grotesk font-medium leading-[0.95] tracking-[-0.05em] text-[clamp(3rem,8vw,7.5rem)]">
              Ready when
              <br />
              you are.
            </h2>
            <Link to="/contact" className="mt-12 inline-flex h-11 items-stretch bg-[#ffffff] font-mono-ui text-[11px] uppercase tracking-wide text-[#111111]">
              <span className="flex w-11 items-center justify-center bg-spec-blue text-[#ffffff]" aria-hidden="true">
                ↓
              </span>
              <span className="flex items-center px-5">Open brief form</span>
            </Link>
          </div>

          <dl className="min-w-0 border-t border-white/10 pt-6 font-mono-ui text-[11px] uppercase tracking-wide md:border-t-0 md:border-l md:pt-0 md:pl-8">
            {details.map(({ label, value, href }) => (
              <div key={label} className="grid gap-1 border-b border-white/10 py-4 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="text-neutral-500">{label}</dt>
                <dd className="min-w-0 break-words normal-case tracking-normal text-[13px] text-[#ffffff]">
                  {href ? (
                    <a href={href} className="hover:underline">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="flex flex-col gap-4 border-t border-[#d9dadd] bg-[#ffffff] px-6 py-4 font-mono-ui text-[10px] uppercase tracking-wide text-[#111111] dark:border-white/10 dark:bg-[#0a0a0b] dark:text-[#f2f2f2] md:flex-row md:items-stretch md:justify-between md:px-10 md:py-0">
        <p className="flex items-center">&copy; {year} Raza Ur Rehman. All rights reserved</p>
        <nav className="flex flex-wrap md:items-stretch">
          {sitemap.map(({ label, to }) => (
            <Link key={label} to={to} className="flex items-center border-l border-[#d9dadd] px-4 dark:border-white/10 py-3 hover:text-spec-blue md:py-4">
              {label}
            </Link>
          ))}
          {socials.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center border-l border-[#d9dadd] px-4 dark:border-white/10 py-3 hover:text-spec-blue md:py-4"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
