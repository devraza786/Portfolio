import { Link } from "react-router-dom";
import { sitemap, socials } from "../utils/Footer";
import WhatsAppIcon from "./WhatsAppIcon";
import { WHATSAPP_URL } from "../utils/whatsapp";

const navLinkClass =
  "flex items-center py-1 border-[#d9dadd] dark:border-white/10 hover:text-spec-blue md:border-l md:px-4 md:py-4";

const details = [
  { label: "Email", value: "hello@razaurrehman.online", href: "mailto:hello@razaurrehman.online" },
  { label: "Availability", value: "Seeking experienced developer roles" },
  { label: "Focus", value: "MERN stack developer" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-[#ffffff]">
      <section id="contact" className="mt-[-2px] px-4 md:px-10 pt-[25px] pb-[25px] md:pt-24 md:pb-20">
        <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">§ 06 — Initiate contact</p>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:items-end">
          <div>
            <h2 className="font-grotesk font-medium leading-[0.95] tracking-[-0.05em] text-[clamp(3.5rem,8vw,7.5rem)]">
              Ready when
              <br />
              you are.
            </h2>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex h-11 items-stretch bg-[#ffffff] font-mono-ui text-[11px] uppercase tracking-wide text-[#111111]">
                <span className="flex w-11 items-center justify-center bg-spec-blue text-[#ffffff]" aria-hidden="true">
                  ↓
                </span>
                <span className="flex items-center px-5">Open brief form</span>
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-stretch bg-[#ffffff] font-mono-ui text-[11px] uppercase tracking-wide text-[#111111]"
              >
                <span className="flex w-11 items-center justify-center bg-[#128C7E] text-[#ffffff]" aria-hidden="true">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <span className="flex items-center px-5">Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <dl className="border-l border-white/10 pl-5 md:pl-8 font-mono-ui text-[11px] uppercase tracking-wide">
            {details.map(({ label, value, href }) => (
              <div key={label} className="relative grid gap-1 border-b border-white/10 py-4 first:pt-0 md:grid-cols-[9rem_1fr] md:items-center md:gap-4">
                <dt className="leading-5 text-neutral-500">{label}</dt>
                <dd className="break-words normal-case tracking-normal text-[13px] leading-5 text-[#ffffff]">
                  {href ? (
                    <a href={href} className="inline-flex h-5 items-center hover:underline after:absolute after:inset-0 after:content-['']">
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
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
          <p className="flex items-center">&copy; {year} Raza Ur Rehman. All rights reserved</p>
          <a
            href="https://vizentrasolutions.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 transition-colors duration-200 hover:text-spec-blue hover:underline underline-offset-4 dark:text-neutral-400"
          >
            Made By Vizentra Solutions
          </a>
        </div>
        <nav
          aria-label="Footer"
          className="grid grid-cols-3 gap-x-4 gap-y-3 border-t border-[#d9dadd] pt-4 dark:border-white/10 md:flex md:flex-wrap md:gap-0 md:border-t-0 md:pt-0"
        >
          {sitemap.map(({ label, to }) => (
            <Link key={label} to={to} className={navLinkClass}>
              {label}
            </Link>
          ))}
          {socials.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={navLinkClass}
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
