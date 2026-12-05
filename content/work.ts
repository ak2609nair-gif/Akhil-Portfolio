// Case studies. Every number here comes from Akhil's own coursework decks in /Assignments.

export type Img = { src: string; alt: string; w: number; h: number; caption?: string; pos?: string };
export type Stat = { value: string; label: string };

export type Block =
  | { kind: "text"; heading: string; body: string[] }
  | { kind: "list"; heading: string; intro?: string; items: { title: string; body: string }[] }
  | { kind: "stats"; heading: string; intro?: string; stats: Stat[] }
  | { kind: "image"; img: Img; wide?: boolean }
  | { kind: "pair"; images: [Img, Img] }
  | { kind: "quote"; quote: string; who: string };

export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  course: string;
  role: string;
  team: string;
  platform: string;
  methods: string[];
  /** The short version, shown on the home page and at the top of the case study. */
  problem: string;
  did: string;
  result: string;
  cover: Img;
  card: Img;
  stats: Stat[];
  blocks: Block[];
};

const allWork: CaseStudy[] = [
  {
    slug: "meditrack",
    title: "MediTrack",
    tagline: "A medication app that reads the prescription, so patients don't have to type it.",
    summary:
      "Elderly patients with chronic illness skip doses because reminder apps make them type every medicine by hand. I designed an app that scans the prescription instead, then tested it three ways.",
    year: "2025 – 2026",
    course: "MDes UX · Project 1, Design Management, Evaluating UX",
    role: "Research, UX, UI, testing",
    team: "Solo",
    platform: "Mobile app",
    methods: ["Literature review", "Contextual inquiry", "Interviews", "SUS", "Eye tracking (A/B)", "Think-aloud"],
    problem:
      "About half of chronic-disease patients in India don't take their medicines as prescribed, and reminder apps make a 65-year-old type every medicine by hand. Most give up.",
    did: "Researched with a literature review, home visits and interviews, then designed an app that scans the prescription, schedules doses around meals and tells the family when a dose is missed.",
    result:
      "It scored 86.25 on the System Usability Scale, against the usual benchmark of 68. Every think-aloud participant finished every task, and no issue was critical.",
    cover: { src: "/work/meditrack-hand.jpg", alt: "A hand holding a phone showing the MediTrack home screen with today's medicines", w: 2000, h: 2250 },
    card: { src: "/work/meditrack-hand.jpg", alt: "MediTrack home screen on a phone", w: 2000, h: 2250, pos: "60% 40%" },
    stats: [
      { value: "86.25", label: "System Usability Scale score. The usual benchmark is 68." },
      { value: "3 / 3", label: "Think-aloud participants finished every task" },
      { value: "0", label: "Critical issues found in testing" },
    ],
    blocks: [
      {
        kind: "text",
        heading: "The problem",
        body: [
          "About half of chronic-disease patients in India don't take their medicines as prescribed. The WHO first reported that figure in 2003, and twenty years later it has barely moved. Chronic diseases cause 60% of deaths in India, and 90 million Indians live with Type 2 diabetes alone.",
          "The apps that exist ask a 65-year-old to type every medicine name, set their own alarms and tell their family themselves. Most people give up and go back to the paper prescription on the fridge.",
        ],
      },
      {
        kind: "list",
        heading: "What research showed",
        intro:
          "I reviewed twelve studies on adherence, mHealth for older adults and prescription OCR, then visited homes, watched pharmacy hand-offs and interviewed patients and caregivers.",
        items: [
          { title: "Typing is the barrier", body: "Manual entry is the first reason older users abandon reminder apps." },
          { title: "Meals beat the clock", body: "In India people remember \"after breakfast\", not \"8:30\". Doctors prescribe that way too." },
          { title: "Alarms say nothing", body: "A generic alarm doesn't say which medicine, what dose, or before or after food." },
          { title: "Prescriptions pile up", body: "When a new illness is diagnosed, the new medicines land on top of the old schedule and patients get confused." },
          { title: "Families are blind", body: "Caregivers, often children in another city, can't tell whether a dose was missed or a schedule changed." },
          { title: "Stock runs out quietly", body: "Patients run out with no warning and no easy way to reorder." },
        ],
      },
      { kind: "image", img: { src: "/work/meditrack-wireframes.jpg", alt: "Four hand-drawn wireframes for the reminder flow", w: 1999, h: 897, caption: "Paper wireframes for receiving a reminder and confirming a dose." }, wide: true },
      {
        kind: "list",
        heading: "Design decisions",
        items: [
          { title: "Scan, don't type", body: "The camera reads medicine names, doses and timings off the prescription. Handwriting varies, so every field stays editable." },
          { title: "Schedule around meals", body: "Breakfast, lunch, dinner and bedtime are the slots, with before or after food on every dose." },
          { title: "Show which pill", body: "Each reminder carries a photo of the strip, for the person with seven white tablets that all look the same." },
          { title: "One tap to confirm", body: "Taken, Skipped or Remind later. Every tap is logged, so the caregiver sees adherence without asking." },
          { title: "Merge, don't replace", body: "A new prescription slots into the existing schedule and the caregiver is told what changed." },
          { title: "Built for 65", body: "Large text by default, Hindi and Marathi, two taps deep at most, and reminders that work offline." },
        ],
      },
      {
        kind: "stats",
        heading: "Testing it three ways",
        intro:
          "I wanted evidence from different angles: how usable it felt, where eyes actually went, and where people got stuck.",
        stats: [
          { value: "86.25", label: "SUS, four people aged 29 to 64 including a doctor. Scores 85, 95, 90 and 75. The usual benchmark is 68." },
          { value: "2", label: "Home-screen concepts compared on a Tobii eye tracker with three participants." },
          { value: "7", label: "Onboarding tasks in think-aloud sessions with three first-time users." },
        ],
      },
      {
        kind: "pair",
        images: [
          { src: "/work/meditrack-heatmap.jpg", alt: "Eye-tracking heatmaps of the two home-screen concepts", w: 2000, h: 1956, caption: "Heatmaps for concepts A and B. Both pulled the eye to the next medicine first." },
          { src: "/work/meditrack-rock.jpg", alt: "MediTrack home screen on a phone", w: 1824, h: 2700, caption: "The concept carried forward." },
        ],
      },
      {
        kind: "text",
        heading: "What the eye tracker told me",
        body: [
          "Time to first fixation on the Next Medicine card was zero seconds in both concepts: the hierarchy worked either way. Most differences between the layouts weren't statistically significant.",
          "The one that was significant was the Need Help block. Primary content survived the layout change; the secondary action is what moved. So that's where I spent the redesign.",
        ],
      },
      {
        kind: "quote",
        quote: "I expected the scan option to be visible immediately.",
        who: "Think-aloud participant, first-time setup",
      },
      {
        kind: "list",
        heading: "What changed after testing",
        intro: "Everyone finished every task. Two issues were medium severity, two were low, none were critical.",
        items: [
          { title: "Scan is the first thing you see", body: "The empty state now leads with a large, high-contrast Scan Prescription action and a line explaining why." },
          { title: "Shorter medicine entry", body: "Related fields are grouped and the form shows progress, one of four, instead of one long page." },
          { title: "Preview before you choose", body: "Text-size options show a live preview of the home screen at that size." },
          { title: "A clear finish", body: "A confirmation screen tells you the medicines were added and reminders are set, before you land on Home." },
        ],
      },
      { kind: "image", img: { src: "/work/meditrack-screens.jpg", alt: "Four redesigned onboarding screens: empty state, text size, add medication, success", w: 2000, h: 914, caption: "Redesigned onboarding after think-aloud testing." }, wide: true },
      {
        kind: "text",
        heading: "What I'd do next",
        body: [
          "Test at home with more people over 60, not in a lab. And try voice onboarding, which the doctor in the SUS round suggested for elderly users.",
        ],
      },
    ],
  },
  {
    slug: "comic-con-india",
    title: "Comic Con India",
    tagline: "One companion for the ticket, the day plan, the map and the wallet.",
    summary:
      "A visit to Comic Con India runs across six disconnected touchpoints, on a network that fails when the crowd arrives. I mapped the service and designed a companion app that holds the whole day together.",
    year: "2026",
    course: "MDes UX · Project 3, service design",
    role: "Service research, UX, UI, testing",
    team: "Solo",
    platform: "Mobile app + service",
    methods: ["Observation", "User study", "Contextual inquiry", "Service blueprint", "Concept comparison", "Think-aloud"],
    problem:
      "A visit to Comic Con India runs across six disconnected touchpoints, from tickets to payments, on a network that fails when the crowd arrives.",
    did: "Ran a user study and contextual inquiry, mapped the service blueprint, and designed one companion app for the ticket, day plan, map and wallet that keeps working offline.",
    result:
      "Five visitors tested the four core flows. Testing cut the route to a planned activity from five screens to one tap on Home.",
    cover: { src: "/work/comiccon-cover.jpg", alt: "A hand holding a phone showing the Plan your Comic Con screen", w: 1250, h: 1725 },
    card: { src: "/work/comiccon-cover.jpg", alt: "The Comic Con India companion app home screen", w: 1250, h: 1725, pos: "50% 35%" },
    stats: [
      { value: "1 tap", label: "To reach a planned activity, down from five screens" },
      { value: "6", label: "Disconnected touchpoints brought into one app" },
      { value: "5", label: "Visitors tested the four core flows" },
    ],
    blocks: [
      {
        kind: "text",
        heading: "Why this service",
        body: [
          "Comic Con India isn't one event. Each day has different guests, panels, stages and stalls, spread across a venue that's hard to read on foot.",
          "I'd been as a visitor and kept hitting the same things: waiting, tickets checked by hand, information spread across different sources, and digital payments struggling when thousands of phones share one network.",
        ],
      },
      {
        kind: "quote",
        quote:
          "Comic Con India's visitor experience is distributed across multiple ticketing, information, scheduling, navigation, payment and physical touchpoints.",
        who: "Final problem statement",
      },
      { kind: "image", img: { src: "/work/comiccon-crowd.jpg", alt: "Visitors queueing with merchandise bags at Comic Con India", w: 2000, h: 1428, caption: "The entry queue. Every visitor's day starts here." }, wide: true },
      {
        kind: "list",
        heading: "Same event, four different visits",
        intro: "The user study found that the same service is not the same experience.",
        items: [
          { title: "First-time visitor", body: "Explores and tries to understand. Needs orientation and guidance." },
          { title: "Regular visitor", body: "Arrives with a plan and wants to optimise it. Needs efficient scheduling and movement." },
          { title: "Cosplayer", body: "Comes to participate and coordinate. Needs contests, schedules and locations." },
          { title: "Experience seeker", body: "Here for guests, stages, gaming or merchandise. Needs timely information and directions." },
        ],
      },
      {
        kind: "pair",
        images: [
          { src: "/work/comiccon-ia.jpg", alt: "Mind map of the connected event companion: home, plan, map, ticket, wallet", w: 2000, h: 1099, caption: "Information architecture of the companion app." },
          { src: "/work/comiccon-sketches.jpg", alt: "Paper sketches of the ticket and event access flow", w: 1999, h: 742, caption: "Sketches for ticket and event access." },
        ],
      },
      {
        kind: "list",
        heading: "The concept",
        intro: "A connected companion that ties the ticket to the visitor and the visitor to the day.",
        items: [
          { title: "Connected ticket", body: "Ticket, visitor identity and event day in one place, wherever the ticket was bought." },
          { title: "Day planning", body: "Turns hundreds of possibilities into a plan: what's on, what I want, when to go." },
          { title: "Contextual information", body: "What's relevant to my day and where I'm standing, not the whole programme." },
          { title: "Works offline", body: "The ticket, plan and map stay available when the venue network gives out." },
          { title: "Event wallet", body: "Top up, pay at stalls and see every transaction and your balance in one place." },
        ],
      },
      { kind: "image", img: { src: "/work/comiccon-blueprint.jpg", alt: "Service blueprint across pre-event, planning, event day, purchase and post-event", w: 2000, h: 1046, caption: "Service blueprint: five stages, from the visitor's actions to back-stage support." }, wide: true },
      {
        kind: "list",
        heading: "What testing changed",
        intro: "Five visitors, from first-timers to a cosplayer, ran the four core flows. Understanding was clear in three of four flows; findability needed work in all four.",
        items: [
          { title: "Context before commitment", body: "The app asked \"Do you have a ticket?\" before people knew what was on. Now they explore the event and its days first." },
          { title: "The day is the context", body: "Every screen now reads through the selected day, because Saturday's Comic Con isn't Sunday's." },
          { title: "Navigate in one tap", body: "Getting to a planned activity took five screens. A Navigate action now sits on Home." },
          { title: "Show the balance", body: "Payment success didn't show what was left in the wallet. Now it does, at the moment you pay." },
        ],
      },
      {
        kind: "text",
        heading: "What I'd do next",
        body: ["Test the offline mode on the venue floor on a busy day, which is exactly where the network fails and the design has to hold."],
      },
    ],
  },
  {
    slug: "revo",
    title: "REVO",
    tagline: "Second-hand appliance parts with a passport of what's known, and what isn't.",
    summary:
      "When a washing machine breaks, a mechanic's word is all you get about a used part. I researched recovery and trust, then designed a marketplace where every part carries an honest Product Passport.",
    year: "2026",
    course: "MDes UX · Elective",
    role: "Research, IA, UI, design system, testing",
    team: "Solo",
    platform: "Mobile app",
    methods: ["Literature review", "Competitor analysis", "13 interviews", "Affinity mapping", "Root-cause analysis", "Think-aloud"],
    problem:
      "Broken appliances still hold working parts, but when a mechanic offers you a used one, their word is all the evidence you get.",
    did: "Interviewed 13 owners, technicians and scrap workers, then designed a parts marketplace where every part carries a Product Passport that labels each fact Verified, Reported, Estimated or Unknown.",
    result:
      "All five usability participants completed their task, four without help. Testing found one high-priority issue, key facts spread across four tabs, and set the next change: a one-glance summary.",
    cover: { src: "/work/revo-cover.jpg", alt: "A hand pulling a phone with the REVO app from a jacket pocket", w: 1008, h: 1080 },
    card: { src: "/work/revo-cover.jpg", alt: "The REVO app on a phone", w: 1008, h: 1080, pos: "30% 40%" },
    stats: [
      { value: "13", label: "Interviews with owners, technicians and scrap workers" },
      { value: "5 / 5", label: "Usability tasks completed, four without help" },
      { value: "30", label: "Screens across five flows" },
    ],
    blocks: [
      {
        kind: "text",
        heading: "The problem",
        body: [
          "The world generated 62 million tonnes of e-waste in 2022, and only 22.3% was formally recycled. Broken washing machines, fridges and irons still hold parts that work.",
          "But when a mechanic offers you a second-hand part, \"it was only used for six months\" is all the evidence you get. There's an information gap between the person selling the part and the person buying it.",
        ],
      },
      {
        kind: "stats",
        heading: "Who I talked to",
        intro: "Semi-structured interviews of 15 to 20 minutes, grouped by thematic analysis into an affinity map and a root-cause diagram.",
        stats: [
          { value: "6", label: "Home-appliance owners: how they decide to repair, replace or discard" },
          { value: "5", label: "Repair technicians: how they source parts and check fit and condition" },
          { value: "2", label: "Recovery and scrap workers: what's practical to recover, test and resell" },
        ],
      },
      {
        kind: "list",
        heading: "What I learned",
        items: [
          { title: "Quality is more than age", body: "Buyers need inspection and test evidence, not just a usage claim." },
          { title: "Known isn't the same as unknown", body: "People need to tell recorded history from guesswork." },
          { title: "Fit comes first", body: "Technicians check compatibility before anything else. A part that doesn't fit is waste twice." },
          { title: "A passport can't invent history", body: "It can organise what was recorded. It can't verify what never was." },
        ],
      },
      {
        kind: "quote",
        quote: "Does it work, and how long did it run? That's all.",
        who: "Repair technician who buys used parts weekly",
      },
      {
        kind: "list",
        heading: "Design decisions",
        items: [
          { title: "Unknown stays Unknown", body: "Every fact in the passport is labelled Verified, Reported, Estimated or Unknown. Missing history is never filled with an assumed usage period." },
          { title: "Verify from anywhere", body: "The passport opens from a listing or from a QR code on the packaging. A buyer never has to start at Home to check a part." },
          { title: "Fit first in search", body: "Search by brand and model shows only parts that fit, with colour-coded grades A, B and C." },
          { title: "Nothing is final until confirmed", body: "Selling an appliance runs through an inspection, a quote and an explicit accept step before anything is collected." },
        ],
      },
      { kind: "image", img: { src: "/work/revo-ia.jpg", alt: "REVO information architecture across 30 screens", w: 1920, h: 1080, caption: "Information architecture: 30 screens, and a passport that opens from anywhere." }, wide: true },
      {
        kind: "pair",
        images: [
          { src: "/work/revo-palette.jpg", alt: "REVO colour palette: graphite, volt, neutrals and grade colours", w: 1920, h: 1080, caption: "Graphite carries text and actions. Volt only highlights." },
          { src: "/work/revo-components.jpg", alt: "REVO UI components: buttons, inputs, chips and grade tags", w: 1920, h: 1080, caption: "Controls, inputs and grade chips." },
        ],
      },
      {
        kind: "stats",
        heading: "Testing",
        intro: "Five persona-based think-aloud sessions, one flow each: an appliance owner, a first-time seller, two technicians and a DIY repairer.",
        stats: [
          { value: "5 / 5", label: "Tasks completed" },
          { value: "4 / 5", label: "Completed without any help" },
          { value: "1", label: "High-priority issue: the passport's key facts were spread across four tabs" },
        ],
      },
      { kind: "image", img: { src: "/work/revo-findings.jpg", alt: "Research findings slide: 5 of 5 tasks completed, 4 of 5 without help, 1 high-priority issue", w: 1920, h: 1080, caption: "The core flows held up. The gap was reading a passport at a glance." }, wide: true },
      {
        kind: "list",
        heading: "What I'd change next",
        items: [
          { title: "A one-glance summary", body: "Condition, tests, fit and history together at the top of every passport." },
          { title: "Code after consent", body: "Show the handover code only after the seller accepts the offer. One participant felt the sale was already agreed." },
          { title: "Grades on the listing", body: "Explain what Grade A and B mean where people compare parts, not only inside the passport." },
        ],
      },
    ],
  },
  {
    slug: "edulabz",
    title: "EduLabz",
    tagline: "Practice real design tasks and see how ready you are, instead of collecting certificates.",
    summary:
      "New designers finish courses and still don't know if they're job-ready. With Aditya Zurange, I researched the confidence gap and designed a platform that measures readiness through real tasks and feedback.",
    year: "2025 – 2026",
    course: "MDes UX · User Research, Information Architecture, Interaction Design, UID",
    role: "Research, IA, interaction design, UI",
    team: "With Aditya Zurange",
    platform: "Web app",
    methods: ["Literature review", "Survey", "Personas", "Fishbone analysis", "Stakeholder mapping", "Think-aloud"],
    problem: "",
    did: "",
    result: "",
    cover: { src: "/work/edulabz-dash.jpg", alt: "EduLabz dashboard: recommended task and a confidence readiness score of 75 out of 100", w: 1999, h: 1111 },
    card: { src: "/work/edulabz-dash.jpg", alt: "EduLabz dashboard with a confidence readiness score chart", w: 1999, h: 1111, pos: "8% 50%" },
    stats: [
      { value: "3", label: "Concepts of the same assessment flow, tested against each other" },
      { value: "4", label: "Courses this project ran through, from research to UI" },
      { value: "1", label: "Primary action per screen, after testing" },
    ],
    blocks: [
      {
        kind: "text",
        heading: "The problem",
        body: [
          "Many students and early-career designers finish their education and still feel unsure they're ready for a job. What's taught and what the workplace expects don't line up, and most platforms validate learning with certificates, not with the ability to do the work.",
          "Without a trustworthy signal, people are left anxious. We wanted to take them from self-doubt, to structured clarity, to visible confidence.",
        ],
      },
      {
        kind: "list",
        heading: "Research",
        items: [
          { title: "Literature, then a survey", body: "A structured literature review shaped the survey questions, so secondary and primary research pointed at the same gaps." },
          { title: "Personas and journeys", body: "Survey results became evidence-based personas and journey maps for early-career UX, product and visual designers." },
          { title: "Root causes", body: "A fishbone diagram separated academic, institutional and personal causes of the confidence gap." },
          { title: "Stakeholders", body: "Students, early-career professionals and career switchers at the centre, mapped by proximity to the problem, impact and influence." },
        ],
      },
      {
        kind: "list",
        heading: "Three concepts, one flow",
        intro:
          "We designed three versions of the same assessment flow and ran think-aloud sessions on each. The third won on autonomy: people wanted to choose their tasks, not be handed one.",
        items: [
          { title: "Explore, don't assign", body: "Search and filters by role, skill, time and company replaced a single recommended task." },
          { title: "Fewer choices up front", body: "Filter overload slowed scanning (Hick's law). Top filters show first, the rest behind More." },
          { title: "One primary action", body: "Competing buttons made people hesitate. Each screen now has one strong call to action." },
          { title: "Keep what worked", body: "The resume pattern from concept two and the onboarding clarity from concept one carried into the final flow." },
        ],
      },
      {
        kind: "text",
        heading: "Visual design",
        body: [
          "Assessments feel like exams, so the interface had to feel calm and professional rather than judgmental. I explored three visual directions and chose the structured productivity dashboard: a deep blue for credibility, a 12-column workspace beside a fixed sidebar, Inter throughout, and progress shown as growth over time rather than a pass or fail.",
        ],
      },
      {
        kind: "pair",
        images: [
          { src: "/work/edulabz-concept1.jpg", alt: "Visual concept one: a friendly learning dashboard with a welcome banner, progress chart and calendar", w: 2000, h: 1422, caption: "Visual concept one: friendly and motivational." },
          { src: "/work/edulabz-concept2.jpg", alt: "Visual concept two: a content-first learning interface with task cards and statistics", w: 2000, h: 1345, caption: "Visual concept two: content discovery first." },
        ],
      },
      { kind: "image", img: { src: "/work/edulabz-dash-full.jpg", alt: "Final EduLabz dashboard: recommended task, confidence readiness score, tasks, to-do list, upcoming tasks and a Pomodoro timer", w: 2000, h: 1416, caption: "Visual concept three, selected: a structured productivity dashboard built around the readiness score." }, wide: true },
      {
        kind: "pair",
        images: [
          { src: "/work/edulabz-colour.jpg", alt: "EduLabz brand colours: primary blue #17399D and secondary #0079B8, with accent colours", w: 2000, h: 1047, caption: "Brand colours chosen for trust and credibility, with bright accents kept for highlights." },
          { src: "/work/edulabz-components.jpg", alt: "EduLabz component library: feature cards, status badges, buttons and schedule cards", w: 2000, h: 1006, caption: "A modular component library: status badges, buttons, schedule cards and inputs." },
        ],
      },
      { kind: "image", img: { src: "/work/edulabz-feedback2.jpg", alt: "EduLabz feedback screen: score 78 of 100, strengths, areas for improvement and a confidence trend", w: 2000, h: 1062, caption: "Feedback after submission: strengths, areas to improve and a confidence trend." }, wide: true },
      {
        kind: "text",
        heading: "What I'd do next",
        body: ["Test the refined flow with a larger group and measure completion time, and explore AI feedback that explains its own score."],
      },
    ],
  },
];

// EduLabz stays written up here but is not shown on the site.
export const work = allWork.filter((w) => w.slug !== "edulabz");

export const getWork = (slug: string) => work.find((w) => w.slug === slug);
