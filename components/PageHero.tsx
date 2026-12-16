import Image from "next/image";

export default function PageHero({
  image,
  title,
  eyebrow,
}: {
  image: string;
  title: string;
  eyebrow?: string;
}) {
  return (
    <section className="hero hero--page">
      <Image src={image} alt="" fill priority sizes="100vw" className="hero__img" />
      <div className="hero__shade" />
      <div className="hero__content">
        {eyebrow && <p className="eyebrow eyebrow--light">{eyebrow}</p>}
        <h1 className="hero__title">{title}</h1>
      </div>
    </section>
  );
}
