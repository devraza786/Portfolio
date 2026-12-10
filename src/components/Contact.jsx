import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DownloadCv from "./DownloadCv";
import WhatsAppIcon from "./WhatsAppIcon";
import { WHATSAPP_URL } from "../utils/whatsapp";

const channels = [
  { label: "Email", value: "hello@razaurrehman.online", href: "mailto:hello@razaurrehman.online" },
  { label: "WhatsApp", value: <WhatsAppIcon className="inline h-4 w-4 align-[-2px]" />, href: WHATSAPP_URL },
  { label: "GitHub", value: "github.com/devraza786", href: "https://github.com/devraza786/" },
  { label: "LinkedIn", value: "linkedin.com/in/raza-ur-rehman786", href: "https://www.linkedin.com/in/raza-ur-rehman786" },
];

const engagements = ["Web app", "Front-end UI", "API and database", "Bug fix or upgrade", "Other"];
const timelines = ["ASAP", "1–3 months", "3–6 months", "Just exploring"];
const stack = ["Next.js", "React.js", "Node.js", "Express.js", "Neon", "TanStack"];

const initialForm = { name: "", email: "", engagement: "", timeline: "", message: "" };
const EMAIL_PASSKEY = import.meta.env.VITE_EMAIL_PASSKEY;

const monoLabel = "font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500";

const Row = ({ label, children }) => (
  <div className="grid gap-3 py-5 border-b border-black/10 md:grid-cols-[200px_1fr] md:items-start">
    <span className={monoLabel}>{label}</span>
    {children}
  </div>
);

const Chips = ({ label, options, value, onSelect }) => (
  <div role="group" aria-label={label} className="flex flex-wrap gap-2 font-mono-ui text-[11px] uppercase tracking-wide">
    {options.map((option) => (
      <button
        key={option}
        type="button"
        aria-pressed={value === option}
        onClick={() => onSelect(option)}
        className={
          "h-8 px-3 border border-black/10 transition-colors " +
          (value === option ? "bg-spec-ink text-white" : "bg-white text-neutral-600 hover:text-spec-ink")
        }
      >
        {option}
      </button>
    ))}
  </div>
);

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  const toggleChoice = (field, option) =>
    setForm((prev) => ({ ...prev, [field]: prev[field] === option ? "" : option }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!EMAIL_PASSKEY) {
      toast.warn("Missing VITE_EMAIL_PASSKEY. Add it to your .env and restart the dev server.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("access_key", EMAIL_PASSKEY);
      payload.append("name", form.name);
      payload.append("email", form.email);
      payload.append("engagement", form.engagement);
      payload.append("timeline", form.timeline);
      payload.append("message", form.message);

      const response = await axios.post("https://api.web3forms.com/submit", payload);

      if (response?.data?.success) {
        toast.success("Message sent successfully!");
        setForm(initialForm);
      } else {
        toast.error(response?.data?.message || "Please enter correct data.");
      }
    } catch (error) {
      const detail = error?.response?.data || error.message || "Unknown error";
      toast.warn(`Submission failed: ${JSON.stringify(detail)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="px-6 md:px-10 pt-16 pb-12">
      <p className={monoLabel}>§ 05 — Project intake</p>
      <h1 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
        /contact
      </h1>

      <div className="mt-10 grid border-t border-black/10 lg:grid-cols-[1fr_1.6fr]">
        <aside className="py-10 lg:pr-12 lg:border-r lg:border-black/10">
          <p className={monoLabel}>Direct channels</p>
          <ul className="mt-5 border-t border-black/10">
            {channels.map(({ label, value, href }) => (
              <li key={label} className="border-b border-black/10">
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-4 font-grotesk text-[17px] hover:text-spec-blue"
                >
                  <span>{label}</span>
                  <span className="min-w-0 break-words font-mono-ui text-[12px] text-neutral-500 group-hover:text-spec-blue">
                    {value}{" "}
                    <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none">
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <DownloadCv />
          </div>

          <p className={`mt-12 ${monoLabel}`}>Availability</p>
          <p className="mt-3 font-grotesk text-[22px] leading-tight tracking-[-0.02em]">Seeking experienced developer roles.</p>

          <p className={`mt-10 ${monoLabel}`}>Core stack</p>
          <div className="mt-4 flex flex-wrap gap-2 font-mono-ui text-[11px] uppercase tracking-wide">
            {stack.map((item) => (
              <span key={item} className="px-3 py-1.5 border border-black/10 text-neutral-700">
                {item}
              </span>
            ))}
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="py-10 lg:pl-12">
          <p className="max-w-[52ch] font-grotesk text-[20px] leading-snug tracking-[-0.01em]">
            Tell me what you want to build or improve. A short message is enough.
          </p>

          <div className="mt-8 border-t border-black/10">
            <Row label="[ A ] Name">
              <input
                type="text"
                name="name"
                aria-label="Name"
                placeholder="Your name"
                value={form.name}
                onChange={updateField("name")}
                autoComplete="name"
                required
                className="w-full bg-transparent font-grotesk text-[17px] outline-none placeholder:text-neutral-400"
              />
            </Row>
            <Row label="[ B ] Email">
              <input
                type="email"
                name="email"
                aria-label="Email"
                placeholder="you@example.com"
                value={form.email}
                onChange={updateField("email")}
                autoComplete="email"
                required
                className="w-full bg-transparent font-grotesk text-[17px] outline-none placeholder:text-neutral-400"
              />
            </Row>
            <Row label="[ C ] Engagement">
              <Chips
                label="Engagement"
                options={engagements}
                value={form.engagement}
                onSelect={(option) => toggleChoice("engagement", option)}
              />
            </Row>
            <Row label="[ D ] Timeline">
              <Chips
                label="Timeline"
                options={timelines}
                value={form.timeline}
                onSelect={(option) => toggleChoice("timeline", option)}
              />
            </Row>
            <Row label="[ E ] Brief">
              <textarea
                name="message"
                aria-label="Brief"
                placeholder="A few sentences is enough."
                value={form.message}
                onChange={updateField("message")}
                required
                rows={6}
                className="w-full min-h-[140px] resize-y bg-transparent font-grotesk text-[17px] leading-relaxed outline-none placeholder:text-neutral-400"
              />
            </Row>
          </div>

          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className={monoLabel}>Sent over HTTPS. Never shared.</p>
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-11 px-6 bg-spec-ink font-mono-ui text-[11px] uppercase tracking-wide text-white transition-opacity disabled:opacity-60"
            >
              + {isSubmitting ? "Sending…" : "Submit brief"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
