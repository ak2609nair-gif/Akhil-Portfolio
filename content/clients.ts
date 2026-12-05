// Client product work at Alchemy. Screens are under NDA, so each project is told in words:
// the problem, what Akhil did, and how it ended. Facts come from the portfolio brief only.
// TODO(Akhil): confirm every client here may be named publicly, and add any real outcome you know
// (shipped date, users, time saved, client feedback). Outcomes below say only what the brief supports.

export type ClientProject = {
  client: string;
  what: string;
  industry: string;
  role: string;
  problem: string;
  did: string;
  outcome: string;
};

export const clientWork: ClientProject[] = [
  {
    client: "3M",
    what: "An inspection app, end to end",
    industry: "Manufacturing · Mobile",
    role: "UX designer",
    problem:
      "Authentic8 is an inspection platform Alchemy customises for each client. 3M needed its own version for its inspectors, without breaking the platform's shared structure.",
    did: "Designed the entire 3M app, from the first flow to the final screens, balancing the platform's structure against what 3M's inspectors needed on site.",
    outcome: "3M's complete inspection app, every flow designed by me.",
  },
  {
    client: "DHS",
    what: "New modules for a years-old admin panel, synced to the inspector app",
    industry: "Inspection · Web + mobile",
    role: "UX designer",
    problem:
      "The client needed new modules in an admin panel designed years earlier. Different stakeholders wanted different views, and admin data had to show up correctly in a separate inspector app.",
    did: "Studied the existing design system and flows, designed the new modules as an extension of them, resolved the conflicting stakeholder views into role-based views, and defined how each piece of admin data appears in the inspector app.",
    outcome: "New modules that read as part of the original product, and one record that reads the same on both platforms.",
  },
  {
    client: "Impex",
    what: "A logistics admin panel for CHAs, CFAs and shipping roles",
    industry: "Logistics · Admin panel",
    role: "UX designer",
    problem: "A multi-role logistics platform where the existing flows held errors in both the steps and the information shown.",
    did: "Designed vessel management, onboarding and an admin view for each stakeholder role. In client meetings I found the flow and information errors and corrected them.",
    outcome: "The errors were fixed in design, before they reached development.",
  },
  {
    client: "Amaron",
    what: "Scan a QR code, earn points, redeem rewards",
    industry: "Automotive batteries · Mobile",
    role: "UX designer",
    problem: "Amaron wanted users to scan a QR code to earn rewards and discounts, inside an app with an established design system.",
    did: "Designed the full coupon flow (scan, validate, redeem) and the points balance and history behind it.",
    outcome: "The complete scan-to-reward feature, built entirely from Amaron's existing design system.",
  },
  {
    client: "Grizzly Force",
    what: "Attendance, payroll and salary disbursement",
    industry: "Security services · Admin panel",
    role: "UX designer, with a senior lead",
    problem: "An admin panel where a mistake in attendance or payroll costs someone their salary.",
    did: "Designed the attendance module, payroll and payroll disbursement. A senior designer guided the user flows and UX decisions; the design was mine.",
    outcome: "Three connected modules, from a day marked present to a salary paid.",
  },
  {
    client: "New Kolkata Sangam",
    what: "Real-estate website, as design lead",
    industry: "Real estate · Website",
    role: "Design lead",
    problem: "A real-estate website that needed one person accountable for its design, from client calls to QA.",
    did: "Led the design with one junior designer reporting to me: design decisions, reviews, client calls and design QA. I was the single point of contact for the developers and the project manager.",
    outcome: "My first project as design lead, accountable for the quality of the whole site.",
  },
  {
    client: "Evergreen Seamless",
    what: "Document and inspection workflows for an industrial pipe ERP",
    industry: "Steel pipes · ERP",
    role: "UX designer",
    problem: "An ERP for an industrial pipe maker that needed documents and inspection reports uploaded and tracked.",
    did: "Designed document and inspection upload, and the full document workflow around it.",
    outcome: "One document workflow, from upload to inspection record.",
  },
  {
    client: "Trendlyne",
    what: "A component system built from existing screens",
    industry: "Fintech · Design system",
    role: "UX designer",
    problem: "A product with many existing screens and no reusable component system behind them.",
    did: "Designed new screens and pulled a reusable component system out of the product's existing designs.",
    outcome: "A component system drawn from what already existed, so new screens match the old ones.",
  },
  {
    client: "MyEngene",
    what: "Website and admin panel for a genomics company",
    industry: "Healthtech · Web",
    role: "UX designer",
    problem: "A DNA-testing company focused on early disease detection, explaining a complex service to the public.",
    did: "Designed the website in Figma and worked on its admin panel.",
    outcome: "The public website and parts of the admin panel.",
  },
  {
    client: "Authentic8",
    what: "Admin panel redesign, my first project",
    industry: "Product authentication · Admin panel",
    role: "UX design intern",
    problem: "Alchemy's own admin panel had grown complicated flows.",
    did: "Redesigned the admin panel and simplified its core flows.",
    outcome: "A simpler admin panel, and the platform I later designed the 3M app on.",
  },
];
