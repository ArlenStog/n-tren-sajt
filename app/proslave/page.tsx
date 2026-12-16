import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { images, restaurant } from "@/lib/data";

export const metadata: Metadata = { title: "Proslave" };

const occasions = [
  { title: "Porodične proslave", text: "Rođendani, krštenja, punoletstva i godišnjice — u toploj, domaćoj atmosferi." },
  { title: "Slave", text: "Posna i mrsna trpeza po običajima, sa svim što uz slavu ide." },
  { title: "Poslovni događaji", text: "Ručkovi, sastanci i proslave kolektiva, uz meni po dogovoru." },
  { title: "Daća i pomeni", text: "Diskretna i dostojanstvena organizacija, sa pažnjom prema porodici." },
];

export default function ProslavePage() {
  return (
    <>
      <PageHero image={images.events} eyebrow="Privatni događaji" title="Proslave u N-Trenu" />

      <section className="section">
        <div className="container narrow center">
          <h2 className="display">Okupite svoje najmilije</h2>
          <div className="divider" />
          <p className="lead">
            Bilo da planirate malo porodično okupljanje ili veću proslavu, naš tim će se
            pobrinuti za svaki detalj — od postavke stolova do menija sastavljenog po vašoj
            meri. Vi uživajte u društvu, a sve ostalo prepustite nama.
          </p>
        </div>

        <div className="container occasions">
          {occasions.map((o) => (
            <div key={o.title} className="occasion">
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="split split--reverse">
        <div className="split__img">
          <Image src={images.interior} alt="Sala restorana" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
        <div className="split__text">
          <p className="eyebrow">Upit za proslavu</p>
          <h2 className="display">Dogovorimo se</h2>
          <p>
            Pozovite nas i recite nam datum, broj gostiju i vrstu događaja. Predložićemo
            meni i ponudu prilagođenu vašim željama.
          </p>
          <a href={restaurant.phoneHref} className="btn btn--dark">Pozovite {restaurant.phone}</a>
        </div>
      </section>
    </>
  );
}
