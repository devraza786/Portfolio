import { Link } from "react-router-dom";
import { sitemap, socials } from "../utils/Footer";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-spec-ink text-white">
      <section id="contact" className="px-6 md:px-10 pt-24 pb-20">
        <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-400">§ 06 — Contact</p>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:items-end">
          <h2 className="font-grotesk font-medium leading-[0.95] tracking-[-0.05em] text-[clamp(3.5rem,8vw,7.5rem)]">
            Ready when
            <br />
            you are.
          </h2>
          <div className="flex flex-col gap-8 md:items-end">
            <div className="grid grid-cols-2 gap-8 font-mono-ui text-[11px] uppercase tracking-wide">
              <div>
                <p className="text-neutral-500">Email</p>
                <a href="mailto:dev.razaurrehaman@gmail.com" className="mt-2 block normal-case tracking-normal text-[13px] hover:underline">
                  dev.razaurrehaman@gmail.com
                </a>
              </div>
              <div>
                <p className="text-neutral-500">Availability</p>
                <p className="mt-2 normal-case tracking-normal text-[13px]">Open to entry-level roles</p>
              </div>
            </div>
            <a
              href="mailto:dev.razaurrehaman@gmail.com"
              className="inline-flex h-11 items-center px-5 bg-spec-blue font-mono-ui text-[11px] uppercase tracking-wide text-white"
            >
              Send an email →
            </a>
          </div>
        </div>
      </section>

      <div className="px-6 md:px-10 py-6 border-t border-white/10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between font-mono-ui text-[10px] uppercase tracking-wide text-neutral-500">
        <p>
          &copy; {year} Raza Ur Rehman
        </p>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {sitemap.map(({ label, to }) => (
            <Link key={label} to={to} className="hover:text-white">
              {label}
            </Link>
          ))}
          {socials.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="hover:text-white">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
