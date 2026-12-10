//****node modules***
import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { ReactLenis, useLenis } from 'lenis/react'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP);

//****components***
import { ToastContainer } from "react-toastify"
import About from "./components/About"
import Contact from "./components/Contact"
import Header from "./components/Header"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Skill from "./components/Skill"
import Start from "./components/Start"
import Work from "./components/Work"
import Footer from "./components/Footer"
import Seo from "./components/Seo"
import Privacy from "./components/Privacy"
import NotFound from "./components/NotFound"
import { AboutPreview, ContactPreview, ServicesPreview, StackPreview, WorkPreview } from "./components/HomePreviews"
import { prefersReducedMotion, useRouteTransition } from "./utils/useRouteTransition"

const Home = () => (
  <>
    <Hero />
    <Start />
    <WorkPreview />
    <ServicesPreview />
    <StackPreview />
    <AboutPreview />
    <ContactPreview />
  </>
);

const ScrollManager = () => {
  const lenis = useLenis();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      lenis?.scrollTo(hash);
    } else {
      lenis?.scrollTo(0, { immediate: true });
    }
  }, [lenis, pathname, hash]);

  return null;
};

const App = () => {
  const { routeLocation, exiting } = useRouteTransition();

  useGSAP(() => {
    const elements = gsap.utils.toArray('.reveal-up');

    if (prefersReducedMotion()) {
      gsap.set(elements, { y: 0, opacity: 1 });
      return;
    }

    elements.forEach((element)=> {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          scrub: true,
          start: '-200 bottom',
          end: 'bottom 80%',
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
    
      })
    })


});

  return (
    <ReactLenis root options={{ smoothWheel: !prefersReducedMotion(), lerp: 0.1 }}>
      <Header />
      <ScrollManager />
      <Seo />
      <main>
        <ToastContainer />
        <div key={routeLocation.pathname} className={exiting ? "route-exit" : "route-enter"}>
          <Routes location={routeLocation}>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/stack" element={<Skill />} />
            <Route path="/work" element={<Work />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </ReactLenis>
  )
}

export default App
