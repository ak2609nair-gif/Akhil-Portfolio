# Akhil Nair — Portfolio

Personal portfolio of Akhil Nair, product and UX designer and creative technologist. One plain page that leads with results: what my work changed at Alchemy, the client products I designed, three case studies with measured outcomes, and the websites I've shipped.

Built with Next.js, with GSAP and Lenis for a few subtle transitions.

## Run it locally

```bash
npm install
npm run dev -- -p 3100
```

Then open http://localhost:3100.

## Update the resume

The resume is written for applicant tracking systems (single column, standard headings, real text). Edit `content/resume.ts`, keep the dev server running, then:

```bash
npm run resume
```

This writes `public/Akhil_Nair_Resume.pdf` (one A4 page).

## Where things live

- `content/` — all copy: profile, results (`impact.ts`), client work, case studies, websites, experience, resume
- `components/` — the page sections
- `app/work/[slug]` — case-study pages
- `app/resume` — printable source of the resume
