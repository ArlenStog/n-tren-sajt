import Image from "next/image";
import Link from "next/link";
import { restaurant } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid container">
        <div className="footer__brand">
          <Image src="/logo.png" alt="N-Tren" width={88} height={88} />
          <p className="footer__tag">{restaurant.tagline}</p>
        </div>

        <div>
          <h4 className="footer__title">Posetite nas</h4>
          <p>
            <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer">
              {restaurant.address}
              <br />
              {restaurant.city}
            </a>
          </p>
          <p>
            <a href={restaurant.phoneHref}>{restaurant.phone}</a>
          </p>
        </div>

        <div>
          <h4 className="footer__title">Radno vreme</h4>
          {restaurant.hours.map((h) => (
            <p key={h.days} className="footer__hours">
              <span>{h.days}</span>
              <span>{h.time}</span>
            </p>
          ))}
        </div>

        <div>
          <h4 className="footer__title">Pratite nas</h4>
          <p>
            <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </p>
          <p>
            <a href={restaurant.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </p>
          <p>
            <Link href="/meni">Dnevni meni</Link>
          </p>
        </div>
      </div>
      <div className="footer__bottom container">
        © {new Date().getFullYear()} Restoran N-Tren, Mladenovac. Sva prava zadržana.
      </div>
    </footer>
  );
}
