import { useState } from "react";
import PropTypes from "prop-types";

const navItems = [
  { index: "00", label: "Index", link: "#" },
  { index: "01", label: "Work", link: "#work" },
  { index: "02", label: "Services", link: "#services" },
  { index: "03", label: "Stack", link: "#stack" },
  { index: "04", label: "About", link: "#about" },
  { index: "05", label: "Contact", link: "#contact" },
];

const Navbar = ({ navOpen, onNavigate }) => {
  const [active, setActive] = useState(0);

  return (
    <nav
      className={
        "font-mono-ui text-[11px] uppercase tracking-wide bg-white " +
        "max-md:absolute max-md:top-full max-md:left-0 max-md:w-full max-md:flex-col max-md:border-b max-md:border-black/10 " +
        (navOpen ? "max-md:flex " : "max-md:hidden ") +
        "md:flex md:h-full"
      }
    >
      {navItems.map(({ index, label, link }, i) => (
        <a
          key={link}
          href={link}
          onClick={() => {
            setActive(i);
            onNavigate?.();
          }}
          className={
            "flex items-center gap-1.5 px-5 h-11 md:h-full whitespace-pre border-black/10 max-md:border-t md:border-r transition-colors hover:text-spec-ink " +
            (active === i ? "font-bold text-spec-ink" : "text-neutral-500")
          }
        >
          <span>[ {index} ]</span>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
};

Navbar.propTypes = {
  navOpen: PropTypes.bool.isRequired,
  onNavigate: PropTypes.func,
};
export default Navbar;
