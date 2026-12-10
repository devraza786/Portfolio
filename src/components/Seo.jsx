import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://razaurrehman.online";

const pages = {
  "/": {
    title: "Raza Ur Rehman | MERN Stack Developer",
    description: "Raza Ur Rehman is a MERN stack developer building responsive interfaces and RESTful APIs with React, Node.js, Express and MongoDB.",
  },
  "/work": {
    title: "Work | Raza Ur Rehman",
    description: "Selected MERN stack projects by Raza Ur Rehman, including responsive web apps built with React and Node.js.",
  },
  "/services": {
    title: "Services | Raza Ur Rehman",
    description: "Frontend and full-stack web development services from Raza Ur Rehman, covering React interfaces and REST APIs.",
  },
  "/stack": {
    title: "Tech Stack | Raza Ur Rehman",
    description: "The tools Raza Ur Rehman uses to build web apps, including React, Node.js, Express, MongoDB and Tailwind CSS.",
  },
  "/about": {
    title: "About | Raza Ur Rehman",
    description: "Learn about Raza Ur Rehman, a self-motivated MERN stack developer seeking experienced developer roles.",
  },
  "/contact": {
    title: "Contact | Raza Ur Rehman",
    description: "Get in touch with Raza Ur Rehman about developer roles or web development projects.",
  },
};

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pages[pathname] ?? pages["/"];
    const url = `${SITE_URL}${pathname}`;

    document.title = page.title;
    setMeta("name", "description", page.description);
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", page.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [pathname]);

  return null;
};

export default Seo;
