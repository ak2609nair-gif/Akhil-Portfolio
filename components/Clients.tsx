const names = ["3M", "Amaron", "DHS", "Impex", "Trendlyne", "Grizzly Force", "MyEngene"];

/** The client strip: who I've designed products for at Alchemy. */
export default function Clients() {
  return (
    <section className="clients center" aria-labelledby="clients-title" data-reveal>
      <h2 id="clients-title" className="clients-title">
        Products I&apos;ve designed for
      </h2>
      <ul className="clients-row">
        {names.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </section>
  );
}
