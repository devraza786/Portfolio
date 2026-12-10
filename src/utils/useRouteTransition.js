import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const EXIT_DURATION_MS = 250;

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const useRouteTransition = () => {
  const location = useLocation();
  const [shownLocation, setShownLocation] = useState(location);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (location.pathname === shownLocation.pathname) {
      setShownLocation(location);
      setExiting(false);
      return;
    }

    if (prefersReducedMotion()) {
      setShownLocation(location);
      return;
    }

    setExiting(true);
    const timer = setTimeout(() => {
      setShownLocation(location);
      setExiting(false);
    }, EXIT_DURATION_MS);

    return () => clearTimeout(timer);
  }, [location, shownLocation.pathname]);

  return { routeLocation: shownLocation, exiting };
};
