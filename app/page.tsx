import Image from "next/image";
import Link from "next/link";
import MenuTabs from "@/components/MenuTabs";
import { images, restaurant } from "@/lib/data";

const pillars = [
  { title: "Domaće meso", place: "sa farmi iz okoline Mladenovca", img: images.meat },
  { title: "Sezonsko povrće", place: "sa pijace, svakog jutra", img: images.veggies },
  { title: "Hleb iz pekare", place: "mesimo i pečemo sami", img: images.bread },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <Image src={images.hero} alt="Sala restorana N-Tren" fill priority sizes="100vw" className="hero__img" />
        <div className="hero__shade" />
        <div className="hero__content">
          <Image src="/logo.png" alt="" width={120} height={120} className="hero__logo" />
          <p className="eyebrow eyebrow--light">Mladenovac · Balkanska 36</p>
          <h1 className="hero__title">Ukus domaće kuhinje</h1>
          <div className="hero__actions">
            <a href={restaurant.phoneHref} className="btn btn--gold">Rezervišite sto</a>
            <Link href="/meni" className="btn btn--outline">Pogledajte meni</Link>
          </div>
        </div>
        <a href="#o-nama" className="hero__scroll" aria-label="Skrolujte dole" />
      </section>

      {/* WELCOME */}
      <section id="o-nama" className="section welcome">
        <div className="container narrow center">
          <h2 className="display">Dobrodošli u N-Tren</h2>
          <div className="divider" />
          <p className="lead">
            U srcu Mladenovca, u Balkanskoj 36, N-Tren je mesto gde se jede kao kod kuće.
            Naša kuhinja čuva recepte koje pamtimo sa porodičnog stola — kuvana jela koja
            se krčkaju od ranog jutra, meso sa roštilja i specijaliteti koje spremamo
            od namirnica iz našeg kraja. Svaki dan donosi novi dnevni meni, a svaki gost
            dobija tanjir pripremljen sa pažnjom.
          </p>
          <a href={restaurant.phoneHref} className="btn btn--dark">Rezervacije · {restaurant.phone}</a>
        </div>
      </section>

      {/* SPLIT IMAGE BAND */}
      <section className="band">
        <div className="band__img">
          <Image src={images.grill} alt="Meso sa roštilja" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
        <div className="band__text">
          <p className="eyebrow">Tradicija na tanjiru</p>
          <h2 className="display display--light">Domaći pristup domaćim namirnicama</h2>
          <p>
            Ne pratimo trendove — pratimo godišnja doba. Jelovnik menjamo sa onim što
            pijaca i okolne farme donesu, a priprema ostaje ona stara: polako, sa merom
            i dušom.
          </p>
        </div>
      </section>

      {/* MENUS */}
      <section className="section menus-home">
        <div className="container center">
          <h2 className="display">Naš meni</h2>
          <div className="divider" />
        </div>
        <div className="container narrow">
          <MenuTabs compact />
          <div className="center" style={{ marginTop: "2.5rem" }}>
            <Link href="/meni" className="btn btn--dark">Ceo meni</Link>
          </div>
        </div>
      </section>

      {/* PRIVATE EVENTS */}
      <section className="split">
        <div className="split__text">
          <p className="eyebrow">Proslave i događaji</p>
          <h2 className="display">Vaš poseban dan, za našim stolom</h2>
          <p>
            Rođendani, krštenja, slave, poslovni ručkovi i porodična okupljanja — N-Tren
            organizuje proslave uz meni prilagođen vama i vašim gostima. Pozovite nas i
            zajedno ćemo osmisliti sve, od predjela do kolača.
          </p>
          <Link href="/proslave" className="btn btn--dark">Saznajte više</Link>
        </div>
        <div className="split__img">
          <Image src={images.events} alt="Svečano postavljena sala" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </section>

      {/* LOCAL SPOTLIGHT */}
      <section className="section spotlight">
        <div className="container center">
          <h2 className="display">Iz našeg kraja</h2>
          <div className="divider" />
          <p className="lead">Namirnice biramo pažljivo — što bliže, to bolje.</p>
        </div>
        <div className="container cards">
          {pillars.map((p) => (
            <article key={p.title} className="card">
              <div className="card__img">
                <Image src={p.img} alt={p.title} fill sizes="(max-width: 900px) 100vw, 33vw" />
              </div>
              <h3 className="card__title">{p.title}</h3>
              <p className="card__sub">{p.place}</p>
            </article>
          ))}
        </div>
      </section>

      {/* DAILY MENU CTA */}
      <section className="cta">
        <Image src={images.table} alt="" fill sizes="100vw" className="cta__img" />
        <div className="cta__shade" />
        <div className="cta__content container narrow center">
          <h2 className="display display--light">Šta se danas kuva?</h2>
          <p>
            Svakodnevne informacije o dnevnom meniju objavljujemo na našem profilu.
            Zapratite nas i budite prvi koji znaju.
          </p>
          <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
            Dnevni meni
          </a>
        </div>
      </section>
    </>
  );
}
