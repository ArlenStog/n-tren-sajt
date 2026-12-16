import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { images, restaurant } from "@/lib/data";

export const metadata: Metadata = { title: "Kontakt" };

export default function KontaktPage() {
  return (
    <>
      <PageHero image={images.interior} eyebrow="Mladenovac" title="Kontakt i lokacija" />

      <section className="section">
        <div className="container contact">
          <div className="contact__info">
            <div>
              <h3 className="contact__label">Adresa</h3>
              <p>
                <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {restaurant.address}, {restaurant.city}
                </a>
              </p>
            </div>
            <div>
              <h3 className="contact__label">Rezervacije</h3>
              <p>
                <a href={restaurant.phoneHref} className="contact__phone">{restaurant.phone}</a>
              </p>
            </div>
            <div>
              <h3 className="contact__label">Radno vreme</h3>
              {restaurant.hours.map((h) => (
                <p key={h.days} className="contact__hours">
                  <span>{h.days}</span>
                  <span>{h.time}</span>
                </p>
              ))}
            </div>
            <div>
              <h3 className="contact__label">Dnevni meni</h3>
              <p>
                Aktuelan dnevni meni objavljujemo svakog dana na{" "}
                <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer">našem profilu</a>.
              </p>
            </div>
          </div>

          <div className="contact__map">
            <iframe
              src={restaurant.mapsEmbed}
              title="Mapa — N-Tren, Balkanska 36, Mladenovac"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
