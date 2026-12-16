// Centralni podaci o restoranu — izmenite ovde i promena važi na celom sajtu.

export const restaurant = {
  name: "N-Tren",
  tagline: "Restoran domaće kuhinje",
  phone: "011/792-4543",
  phoneHref: "tel:+381117924543",
  address: "Balkanska 36",
  city: "Mladenovac",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Balkanska+36+Mladenovac",
  mapsEmbed: "https://www.google.com/maps?q=Balkanska+36,+Mladenovac&output=embed",
  // TODO: upišite pravi link ka profilu (Instagram/Facebook) gde se objavljuje dnevni meni
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  // TODO: proverite radno vreme
  hours: [
    { days: "Ponedeljak – Petak", time: "08:00 – 23:00" },
    { days: "Subota", time: "09:00 – 24:00" },
    { days: "Nedelja", time: "10:00 – 22:00" },
  ],
};

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const images = {
  hero: u("photo-1414235077428-338989a2e8c0", 2400),
  interior: u("photo-1517248135467-4c7edcad34c4"),
  grill: u("photo-1544025162-d76694265947"),
  plate: u("photo-1504674900247-0877df9cc836"),
  events: u("photo-1519671482749-fd09be7ccebf"),
  table: u("photo-1559339352-11d035aa65de"),
  bread: u("photo-1509440159596-0249088772ff", 900),
  veggies: u("photo-1498837167922-ddd27525d352", 900),
  meat: u("photo-1600891964092-4316c288032e", 900),
};

export type MenuItem = { name: string; desc?: string; price: string };
export type MenuSection = { title: string; items: MenuItem[] };
export type Menu = { id: string; label: string; intro: string; sections: MenuSection[] };

// TODO: zamenite primerima pravim jelima i cenama
export const menus: Menu[] = [
  {
    id: "dnevni",
    label: "Dnevni meni",
    intro:
      "Svakog dana spremamo kuvana jela kao kod kuće. Aktuelan dnevni meni objavljujemo na našem profilu na društvenim mrežama.",
    sections: [
      {
        title: "Kuvana jela",
        items: [
          { name: "Pasulj prebranac", desc: "sa domaćom kobasicom", price: "590" },
          { name: "Sarma", desc: "u kiselom kupusu, sa suvim mesom", price: "750" },
          { name: "Gulaš", desc: "juneći, sa domaćim testom", price: "790" },
          { name: "Podvarak", desc: "sa svinjskim mesom iz rerne", price: "780" },
          { name: "Punjene paprike", desc: "u paradajz sosu", price: "720" },
        ],
      },
      {
        title: "Čorbe i supe",
        items: [
          { name: "Teleća čorba", price: "390" },
          { name: "Domaća pileća supa", desc: "sa rezancima", price: "350" },
          { name: "Riblja čorba", desc: "petkom", price: "420" },
        ],
      },
    ],
  },
  {
    id: "rostilj",
    label: "Roštilj i specijaliteti",
    intro: "Meso sa roštilja i specijaliteti kuće, pripremljeni na tradicionalan način.",
    sections: [
      {
        title: "Sa roštilja",
        items: [
          { name: "Ćevapi", desc: "10 kom, lepinja, luk, kajmak", price: "890" },
          { name: "Pljeskavica", desc: "punjena kajmakom i sirom", price: "950" },
          { name: "Karađorđeva šnicla", desc: "pomfrit, tartar sos", price: "1.290" },
          { name: "Mešano meso", desc: "za dve osobe", price: "2.490" },
          { name: "Pileći file", desc: "na žaru, grilovano povrće", price: "890" },
        ],
      },
      {
        title: "Specijaliteti kuće",
        items: [
          { name: "N-Tren plata", desc: "za četiri osobe, izbor mesa i priloga", price: "4.900" },
          { name: "Teletina ispod sača", desc: "po porudžbini", price: "1.690" },
          { name: "Jagnjetina", desc: "pečena, sa mladim krompirom", price: "1.790" },
        ],
      },
      {
        title: "Salate i prilozi",
        items: [
          { name: "Šopska salata", price: "390" },
          { name: "Srpska salata", price: "350" },
          { name: "Urnebes", price: "320" },
          { name: "Domaći pomfrit", price: "290" },
        ],
      },
    ],
  },
  {
    id: "pica",
    label: "Pića",
    intro: "Domaće rakije, vina iz srpskih podruma i osvežavajuća pića.",
    sections: [
      {
        title: "Rakije",
        items: [
          { name: "Šljivovica", desc: "0,03 l", price: "220" },
          { name: "Dunjevača", desc: "0,03 l", price: "260" },
          { name: "Lozovača", desc: "0,03 l", price: "220" },
        ],
      },
      {
        title: "Vino i pivo",
        items: [
          { name: "Belo vino", desc: "čaša 0,187 l", price: "390" },
          { name: "Crno vino", desc: "čaša 0,187 l", price: "390" },
          { name: "Točeno pivo", desc: "0,5 l", price: "290" },
        ],
      },
      {
        title: "Bezalkoholna pića",
        items: [
          { name: "Domaća limunada", price: "290" },
          { name: "Sokovi", desc: "0,25 l", price: "250" },
          { name: "Domaća kafa", price: "180" },
        ],
      },
    ],
  },
];
