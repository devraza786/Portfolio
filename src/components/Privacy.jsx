const sections = [
  {
    heading: "Who we are",
    body: [
      "This website, razaurrehman.online, is the portfolio of Raza Ur Rehman, a MERN stack developer. You can contact us at hello@razaurrehman.online.",
    ],
  },
  {
    heading: "Information you send us",
    body: [
      "If you use the project intake form, we receive the name, email address, engagement type, timeline and message you enter. Submissions are processed by Web3Forms, which forwards them to our inbox.",
      "If you email us directly, we receive your message and the address it was sent from.",
    ],
  },
  {
    heading: "Information stored in your browser",
    body: [
      "The site remembers your light or dark theme choice in your browser's local storage. This value stays on your device, is not sent to us, and can be cleared at any time in your browser settings.",
    ],
  },
  {
    heading: "Analytics, cookies and tracking",
    body: [
      "This site does not use analytics, advertising cookies or tracking pixels, and we do not sell personal information.",
      "Our hosting provider may keep standard server logs, such as IP address and request time, to keep the site running and secure.",
    ],
  },
  {
    heading: "Third-party services",
    body: [
      "Fonts are loaded from Google Fonts, so your IP address is shared with Google when a page loads.",
      "Links to GitHub, LinkedIn and other websites are governed by those sites' own privacy policies.",
    ],
  },
  {
    heading: "How long we keep information",
    body: [
      "Enquiry messages are kept only as long as needed to reply and to manage any resulting project, and are deleted on request.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "You can ask to see, correct or delete the personal information we hold about you by emailing hello@razaurrehman.online.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The date below shows when it was last changed.",
    ],
  },
];

const Privacy = () => (
  <section className="px-6 md:px-10 pt-16 pb-12">
    <p className="font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">Legal</p>
    <h1 className="mt-6 font-grotesk font-medium leading-[0.9] tracking-[-0.05em] text-[clamp(4rem,10vw,9rem)]">
      /privacy
    </h1>
    <p className="mt-8 font-mono-ui text-[11px] uppercase tracking-wide text-neutral-500">Last updated: December 10, 2026</p>

    <div className="mt-10 max-w-[64ch] border-t border-black/10">
      {sections.map(({ heading, body }) => (
        <div key={heading} className="py-8 border-b border-black/10">
          <h2 className="font-grotesk text-[22px] font-medium tracking-[-0.02em]">{heading}</h2>
          {body.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-[14px] leading-relaxed text-neutral-700">
              {paragraph}
            </p>
          ))}
        </div>
      ))}
    </div>
  </section>
);

export default Privacy;
