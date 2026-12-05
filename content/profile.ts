// Everything about Akhil that appears on the site. Edit text here, not in components.

export const profile = {
  name: "Akhil Nair",
  fullName: "Akhil Sanjeev Nair",
  role: "Product, UX and UI/UX designer",
  location: "Navi Mumbai, India",
  timezone: "Asia/Kolkata",
  status: "Actively looking for new roles",
  // TODO(Akhil): confirm which address recruiters should use.
  email: "ak2004nair@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/akhilnair2609/",
    behance: "https://www.behance.net/akhilnair26",
  },
  resume: "/Akhil_Nair_Resume.pdf",
  portrait: "/img/akhil-cutout.png",
  portraitFull: "/img/akhil.jpg",

  headline: "Product & UX designer for complex systems, who also ships the code.",
  statement:
    "I'm Akhil, a product and UX designer at Alchemy. Two years designing enterprise products for clients like 3M and Amaron, and since March 2026, every client website the company ships.",

  // The four numbers a recruiter should leave with. Each one is backed up further down the page.
  proof: [
    { value: "2+", unit: "years", label: "designing enterprise products at Alchemy" },
    { value: "10", unit: "products", label: "designed for clients like 3M, Amaron and DHS" },
    { value: "11", unit: "websites", label: "designed, built and shipped since March 2026" },
    { value: "3", unit: "sites", label: "moved off Webflow, ending their monthly bill" },
  ],

  bio: [
    "I'm Akhil, a junior UX designer at Alchemy in Ahmedabad and a second-year MDes UX student at Symbiosis Institute of Design. Since March 2026 I also build every client website the company ships.",
    "Most of my work is the part of a product nobody shows in a pitch: inspection apps, admin panels, ERP document flows, payroll and rewards. That usually means working inside someone else's design system and getting several stakeholders to agree on one flow.",
    "I studied computer science before design, so when AI made it possible to design in code, I moved fast. Next I want to own a product and go deep on the people who use it.",
  ],

  skills: [
    {
      group: "Product & UX",
      items: [
        "Stakeholder interviews",
        "Requirement analysis",
        "Information architecture",
        "User flows",
        "Role-based, multi-stakeholder design",
        "Wireframing & prototyping",
        "Usability testing (SUS, think-aloud, eye tracking)",
        "Design systems & component libraries",
        "Design QA & developer handoff",
      ],
    },
    {
      group: "Build",
      items: ["Next.js", "React", "HTML, CSS, JavaScript", "GSAP & Lenis", "Three.js", "Webflow", "Vercel", "cPanel hosting"],
    },
    {
      group: "Tools",
      items: ["Figma", "Claude & Claude Code", "Google AI Studio", "Tobii eye tracking", "Google Forms"],
    },
    {
      group: "Domains",
      items: [
        "Enterprise admin panels",
        "Inspection apps",
        "ERP & logistics",
        "Payroll & HR",
        "Loyalty & rewards",
        "Healthtech",
        "Real estate",
      ],
    },
  ],
};
