import { Link, useLocation } from "react-router-dom";
import PropTypes from "prop-types";

const navItems = [
  { index: "00", label: "Index", to: "/" },
  { index: "01", label: "Work", to: "/work" },
  { index: "02", label: "Services", to: "/#services" },
  { index: "03", label: "Stack", to: "/#stack" },
  { index: "04", label: "About", to: "/about" },
  { index: "05", label: "Contact", to: "/#contact" },
];

const isActive = (to, { pathname, hash }) => {
  const [path, fragment] = to.split("#");
  return pathname === path && hash === (fragment ? `#${fragment}` : "");
};

const Navbar = ({ navOpen, onNavigate }) => {
  const location = useLocation();

  return (
    <nav
      className={
        "font-mono-ui text-[11px] uppercase tracking-wide bg-white " +
        "max-md:absolute max-md:top-full max-md:left-0 max-md:w-full max-md:flex-col max-md:border-b max-md:border-black/10 " +
        (navOpen ? "max-md:flex " : "max-md:hidden ") +
        "md:flex md:h-full"
      }
    >
      {navItems.map(({ index, label, to }) => {
        const active = isActive(to, location);
        return (
          <Link
            key={to}
            to={to}
            onClick={() => onNavigate?.()}
            className={
              "flex items-center gap-1.5 px-5 h-11 md:h-full whitespace-pre border-black/10 max-md:border-t md:border-r transition-colors hover:text-spec-ink " +
              (active ? "font-bold text-spec-ink" : "text-neutral-500")
            }
          >
            <span>[ {index} ]</span>
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

Navbar.propTypes = {
  navOpen: PropTypes.bool.isRequired,
  onNavigate: PropTypes.func,
};
export default Navbar;
