import { useEffect, useRef } from "react";
import "./CustomCursor.css";

const interactiveSelector =
  "a, button, [role='button'], input, select, textarea, label, summary, [data-cursor-hover]";

const CustomCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;

    const cursor = cursorRef.current;
    const root = document.documentElement;

    const handleMove = (e) => {
      if (e.pointerType === "touch") return;
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      cursor.classList.add("is-visible");
    };

    const handleOver = (e) => {
      cursor.classList.toggle("is-hovering", Boolean(e.target.closest?.(interactiveSelector)));
    };

    const handleLeave = (e) => {
      if (!e.relatedTarget) cursor.classList.remove("is-visible");
    };

    root.classList.add("has-custom-cursor");
    window.addEventListener("pointermove", handleMove);
    document.addEventListener("pointerover", handleOver);
    document.addEventListener("mouseout", handleLeave);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerover", handleOver);
      document.removeEventListener("mouseout", handleLeave);
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor-ring" />
      <span className="custom-cursor-dot" />
    </div>
  );
};

export default CustomCursor;
