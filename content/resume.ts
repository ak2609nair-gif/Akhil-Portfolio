// The resume, written for applicant tracking systems (ATS) first and people second.
// /resume renders this as a single-column page; `npm run resume` prints it to
// public/Akhil_Nair_Resume.pdf.
//
// ATS rules this follows (keep them when editing):
// - one column, no tables, text boxes, icons, photos or graphics
// - standard section headings: Summary, Skills, Experience, Projects, Education
// - each job on its own: title, company, location, dates ("Mon YYYY – Present")
// - bullets start with a verb and carry a number where a real one exists
// - contact details in the body, not in a page header or footer
// - links written out in full, so they survive as text
// - keywords from UX / product design job posts, used where they're true
//
// TODO(Akhil): add a phone number (most Indian recruiters and many ATS forms expect one),
// the portfolio URL once the site is live, and confirm the dates marked below.

export const resume = {
  name: "Akhil Sanjeev Nair",
  title: "Product Designer | UX Designer | UI/UX Designer",
  contact: [
    "Navi Mumbai, Maharashtra, India",
    "ak2004nair@gmail.com",
    // "+91 XXXXX XXXXX",  TODO(Akhil): phone
    "linkedin.com/in/akhilnair2609",
    "behance.net/akhilnair26",
    // "akhilnair.design",  TODO(Akhil): portfolio URL once live
  ],

  summary:
    "Product and UX designer with 2+ years on enterprise B2B products (admin panels, inspection apps, ERP, logistics, payroll, loyalty) for clients including 3M and Amaron. Computer science engineer who designs in code: shipped 11 client websites in Next.js since March 2026. M.Des UX student at Symbiosis Institute of Design.",

  skills: [
    {
      group: "UX design",
      items:
        "User research, usability testing, information architecture, user flows, wireframing, prototyping, interaction design, design systems, service design, stakeholder management, design QA, developer handoff",
    },
    { group: "Research", items: "User interviews, contextual inquiry, think-aloud, SUS, eye tracking, affinity mapping, journey mapping" },
    { group: "Tools", items: "Figma, Webflow, Claude Code, Google AI Studio, HTML, CSS, JavaScript, React, Next.js, Vercel, cPanel" },
  ],

  experience: [
    {
      title: "Junior UX Designer",
      company: "Alchemy",
      location: "Ahmedabad, India",
      dates: "2025 – Present", // TODO(Akhil): exact month you became Junior UX Designer
      bullets: [
        "Since March 2026 also do creative-technologist work: built and shipped 11 client websites as the only website builder in a 40+ developer company, using AI-assisted design-to-code, Next.js and React on Vercel and cPanel.",
        "Moved 3 sites (FAHM, Evergreen Seamless, Alchemy) off Webflow to self-hosted Next.js, ending monthly fees.",
        "Built AI demo sites for sales pitches; recognised by a senior colleague for contributing to company growth.",
        "Extended a legacy DHS admin panel with new modules in its existing design system; turned conflicting stakeholder needs into role-based views and defined data sync with the inspector mobile app.",
        "Designed vessel management, onboarding and multi-role views (CHA, CFA) for Impex's logistics platform; found and corrected flow and information errors in client meetings before development.",
        "Designed Amaron's QR scan-to-earn rewards flow (scan, validate, redeem, points history) in its design system.",
        "Led design of the New Kolkata Sangam real-estate website: managed 1 junior designer, ran client calls and design QA, and was the single point of contact for developers and the PM.",
        "Designed Grizzly Force's payroll, Evergreen's ERP document flow and Trendlyne's component system.",
      ],
    },
    {
      title: "UX Design Intern",
      company: "Alchemy",
      location: "Ahmedabad, India",
      dates: "Aug 2024 – 2025",
      bullets: [
        "Designed the complete 3M inspection mobile app end to end on Alchemy's white-label Authentic8 platform.",
        "Redesigned the Authentic8 admin panel and wrote case studies and social posts for Alchemy's marketing.",
      ],
    },
    {
      title: "Freelance UX Designer",
      company: "RIASEC",
      location: "India",
      dates: "Feb 2024 – Jun 2024",
      bullets: ["Designed RIASEC, a career-counselling app for a mentor's students, end to end from scratch."],
    },
    {
      title: "UX Design Intern, Team Lead",
      company: "CM e Services",
      location: "India",
      dates: "Jan 2024 – Apr 2024",
      bullets: [
        "Led one intern reporting to me and redesigned the company website around a new brand identity.",
        "Designed a quick-commerce platform with time-based product recommendations.",
      ],
    },
    {
      title: "UX Design Intern",
      company: "Redple Technologies",
      location: "Pune, India",
      dates: "Jun 2023 – Aug 2023",
      bullets: [
        "Designed a cricket and sports-updates app and a client ticket-booking flow; took manual work off a senior.",
      ],
    },
    {
      title: "Freelance Technical Writer",
      company: "OneWeb LLP",
      location: "India",
      dates: "Apr 2022 – Aug 2023",
      bullets: [],
    },
    {
      title: "Research Intern",
      company: "Arcelor Technologies",
      location: "India",
      dates: "Nov 2022",
      bullets: ["One-month chemistry research project on non-Newtonian fluids."],
      siteOnly: true, // not UX work, so it stays off the one-page resume
    },
  ],

  projects: [
    {
      name: "MediTrack, medication adherence app",
      context: "M.Des project",
      dates: "2025 – 2026",
      bullets: [
        "Designed a prescription-scanning medication app for elderly patients; scored 86.25 on the System Usability Scale (benchmark 68), validated with Tobii eye-tracking A/B testing and think-aloud sessions.",
      ],
    },
    {
      name: "REVO, marketplace for recovered appliance parts",
      context: "M.Des project",
      dates: "2026",
      bullets: [
        "Ran 13 user interviews, then designed the information architecture for 30 screens and a design system; usability testing reached 5 of 5 task completion, 4 of 5 without help.",
      ],
    },
    {
      name: "Comic Con India, service design",
      context: "M.Des project",
      dates: "2026",
      bullets: [
        "Designed a companion app from a service blueprint; testing with 5 visitors cut navigation from 5 screens to 1 tap.",
      ],
    },
  ],

  education: [
    {
      degree: "Master of Design (M.Des), User Experience Design",
      school: "Symbiosis Institute of Design, Pune",
      dates: "2025 – 2027 (expected)",
    },
    {
      degree: "Bachelor of Technology (B.Tech), Computer Science and Engineering (Automation and IoT)",
      school: "Pillai College of Engineering, University of Mumbai",
      dates: "2024",
      note: "Avishkar Research Convention: zonal-level selection.",
    },
  ],
};
