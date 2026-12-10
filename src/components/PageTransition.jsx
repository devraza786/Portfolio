import { useState } from "react";
import PropTypes from "prop-types";
import { Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";

const routeOrder = ["/", "/work", "/services", "/stack", "/about", "/contact", "/privacy"];

const normalizePath = (pathname) => pathname.replace(/\/+$/, "") || "/";

const routeIndex = (pathname) => {
  const index = routeOrder.indexOf(normalizePath(pathname));
  return index === -1 ? routeOrder.length : index;
};

const EASE = [0.22, 1, 0.36, 1];

const forwardHidden = "polygon(0% 0%, -20% 0%, 0% 50%, -20% 100%, 0% 100%)";
const forwardShown = "polygon(0% 0%, 100% 0%, 120% 50%, 100% 100%, 0% 100%)";
const backHidden = "polygon(120% 0%, 100% 0%, 100% 100%, 120% 100%, 100% 50%)";
const backShown = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, -20% 50%)";

const pageVariants = {
  initial: (direction) => ({ clipPath: direction > 0 ? forwardHidden : backHidden }),
  animate: (direction) => ({
    clipPath: direction > 0 ? forwardShown : backShown,
    transition: { duration: 0.6, ease: EASE },
  }),
  exit: {
    opacity: 0,
    pointerEvents: "none",
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

const reducedVariants = {
  initial: { opacity: 1 },
  animate: { opacity: 1, transition: { duration: 0 } },
  exit: { opacity: 1, transition: { duration: 0 } },
};

const PageTransition = ({ children }) => {
  const location = useLocation();
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();
  const [navigation, setNavigation] = useState({ pathname: location.pathname, direction: 1 });

  let { direction } = navigation;
  if (navigation.pathname !== location.pathname) {
    direction = routeIndex(location.pathname) >= routeIndex(navigation.pathname) ? 1 : -1;
    setNavigation({ pathname: location.pathname, direction });
  }

  const handleExitComplete = () => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true });
  };

  return (
    <AnimatePresence mode="wait" initial={false} custom={direction} onExitComplete={handleExitComplete}>
      <Motion.div
        key={location.pathname}
        custom={direction}
        variants={reduceMotion ? reducedVariants : pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Routes location={location}>{children}</Routes>
      </Motion.div>
    </AnimatePresence>
  );
};

PageTransition.propTypes = {
  children: PropTypes.node.isRequired,
};

export default PageTransition;
