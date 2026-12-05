import Image from "next/image";

const services = [
  {
    title: "Enterprise product design",
    text: "Admin panels, inspection apps, ERP, payroll and rewards flows for clients like 3M, Amaron and DHS.",
    img: { src: "/work/revo-ia.jpg", w: 1920, h: 1080 },
  },
  {
    title: "Design systems",
    text: "Extending legacy systems without breaking them, and pulling component libraries out of existing screens.",
    img: { src: "/work/revo-components.jpg", w: 1920, h: 1080 },
  },
  {
    title: "Research and testing",
    text: "Interviews, SUS, eye tracking and think-aloud sessions, so every decision has evidence behind it.",
    img: { src: "/work/meditrack-heatmap.jpg", w: 2000, h: 1956 },
  },
  {
    title: "Design to code",
    text: "Websites designed with AI, built in Next.js and hosted on Vercel or cPanel, end to end.",
    img: { src: "/sites/thecurve.jpg", w: 1440, h: 900 },
  },
];

export default function Services() {
  return (
    <section className="section center" aria-labelledby="services-title">
      <div className="section-head" data-reveal>
        <h2 id="services-title" className="h2">
          What I do
        </h2>
        <p className="lead">Four things I&apos;m hired for, and each one has numbers further down.</p>
      </div>
      <ul className="services" data-reveal>
        {services.map((s) => (
          <li className="service" key={s.title}>
            <span className="service-img">
              <Image src={s.img.src} alt="" width={s.img.w} height={s.img.h} sizes="(max-width: 700px) 90vw, 420px" />
            </span>
            <h3 className="service-title">{s.title}</h3>
            <p className="muted">{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
