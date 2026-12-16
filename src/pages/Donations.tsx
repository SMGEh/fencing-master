import { donations } from "../data/donationsData";

export default function Donations() {
  return (
    <>
      <section className="sec">
        <div className="in">
          <p className="eyebrow">International Olympic Academy</p>
          <h1 className="h2">Donations to the IOA</h1>
        </div>
      </section>

      <section className="sec books-sec">
        <div className="in donations">
          {donations.map((item) => (
            <article key={item.title} className="card donation">
              <img
                className="donation-photo"
                src={`${import.meta.env.BASE_URL}images/donations/${item.image}`}
                alt={item.imageAlt}
              />
              <div>
                <h2 className="book-title">{item.title}</h2>
                {item.info.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <dl className="donation-details">
                {item.details.map((d) => (
                  <div key={d.label}>
                    <dt>{d.label}</dt>
                    <dd>{d.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
