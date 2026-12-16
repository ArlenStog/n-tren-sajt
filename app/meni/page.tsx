import type { Metadata } from "next";
import MenuTabs from "@/components/MenuTabs";
import PageHero from "@/components/PageHero";
import { images, restaurant } from "@/lib/data";

export const metadata: Metadata = { title: "Meni" };

export default function MeniPage() {
  return (
    <>
      <PageHero image={images.plate} eyebrow="Domaća kuhinja" title="Meni" />
      <section className="section">
        <div className="container narrow">
          <MenuTabs />
          <p className="note center">
            Cene su izražene u dinarima sa uključenim PDV-om. Za informacije o
            alergenima obratite se osoblju ili pozovite{" "}
            <a href={restaurant.phoneHref}>{restaurant.phone}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
