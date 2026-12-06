import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Header = () => {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full h-11 z-90 flex items-stretch bg-white text-spec-ink border-b border-black/10">
      <Link
        to="/"
        className="flex items-center gap-2 px-5 border-r border-black/10 font-grotesk font-bold text-[17px] tracking-tight"
      >
        <span className="grid place-items-center w-[22px] h-[22px] rounded-full bg-spec-ink">
          <img src="/images/logo.svg" width={9} height={9} alt="" />
        </span>
        RAZA
      </Link>

      <Navbar navOpen={navOpen} onNavigate={() => setNavOpen(false)} />

      <div className="ml-auto flex items-center gap-1.5 pr-4 md:pr-6 font-mono-ui text-[11px] uppercase tracking-wide font-medium text-spec-green">
        <span aria-hidden="true">●</span>
        <span className="max-sm:hidden">Accepting new work</span>
      </div>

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
