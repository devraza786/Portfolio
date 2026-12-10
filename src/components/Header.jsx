import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import { WHATSAPP_URL } from "../utils/whatsapp";

const Header = () => {
  const [navOpen, setNavOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  };

  return (
    <header className="fixed top-0 left-0 w-full h-11 z-90 flex items-stretch bg-white text-spec-ink border-b border-black/10">
      <Link to="/" className="flex items-center px-5 border-r border-black/10">
        <img src="/images/logo-light.webp" alt="RAZA" className="h-6 w-auto object-contain dark:hidden" />
        <img src="/images/logo-dark.webp" alt="RAZA" className="hidden h-6 w-auto object-contain dark:block" />
      </Link>

      <Navbar navOpen={navOpen} onNavigate={() => setNavOpen(false)} />

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="ml-auto flex h-11 items-center gap-1.5 px-4 md:px-6 border-l border-black/10 font-mono-ui text-[11px] uppercase tracking-wide font-medium text-spec-green transition-colors hover:bg-black/5 hover:underline"
      >
        <span aria-hidden="true" className="animate-pulse motion-reduce:animate-none">●</span>
        <span className="max-sm:hidden">Accepting new work</span>
      </a>

      <button
        type="button"
        aria-label="Toggle colour mode"
        onClick={toggleTheme}
        className="grid place-items-center w-11 border-l border-black/10"
      >
        <span className="material-symbols-rounded text-[20px]! text-spec-ink">
          {dark ? "light_mode" : "dark_mode"}
        </span>
      </button>

      <button
        type="button"
        aria-label="Toggle menu"
        onClick={() => setNavOpen((prev) => !prev)}
        className="md:hidden grid place-items-center w-11 border-l border-black/10"
      >
        <span className="material-symbols-rounded text-[20px]! text-spec-ink">
          {navOpen ? "close" : "menu"}
        </span>
      </button>
    </header>
  );
};

export default Header;
