import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="px-6 md:px-10 pt-16 pb-12">
    <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">Error 404</p>
    <h1 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
      Not found
    </h1>
    <p className="mt-8 max-w-[48ch] text-[14px] leading-relaxed text-neutral-700">
      The page you are looking for does not exist or has moved.
    </p>
    <Link
      to="/"
      className="mt-8 inline-flex h-10 items-center px-4 bg-spec-blue font-mono-ui text-[11px] uppercase tracking-wide text-white"
    >
      Back to home →
    </Link>
  </section>
);

export default NotFound;
