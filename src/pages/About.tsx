import { Link } from "react-router-dom";
import heroCar from "@/assets/hero-car.jpg";
import { useI18n } from "@/i18n/I18nProvider";

const About = () => {
  const { t } = useI18n();
  return (
    <>
      <section className="container pt-20 pb-16">
        <div className="font-mono-label text-primary mb-4">{t("about.tag")}</div>
        <h1 className="font-display text-5xl md:text-7xl max-w-4xl text-balance leading-[0.95]">
          {t("about.title")}
        </h1>
        <p className="mt-8 text-lg text-muted-foreground max-w-2xl leading-relaxed">{t("about.intro")}</p>
      </section>

      <section className="relative h-[60vh] overflow-hidden">
        <img src={heroCar} alt="Garage scene" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero" />
      </section>

      <section className="container py-24 grid md:grid-cols-3 gap-16">
        {[
          { n: "01", t: t("about.b1.t"), d: t("about.b1.d") },
          { n: "02", t: t("about.b2.t"), d: t("about.b2.d") },
          { n: "03", t: t("about.b3.t"), d: t("about.b3.d") },
        ].map((b) => (
          <div key={b.n}>
            <div className="font-display text-7xl text-primary/30">{b.n}</div>
            <h3 className="font-display text-2xl mt-4 mb-3">{b.t}</h3>
            <p className="text-muted-foreground leading-relaxed">{b.d}</p>
          </div>
        ))}
      </section>

      <section className="container pb-24">
        <div className="grid md:grid-cols-4 gap-8 border-y border-border py-12">
          {[
            { k: "10", l: t("about.s1") },
            { k: "6", l: t("about.s2") },
            { k: "2.4k", l: t("about.s3") },
            { k: "4.97", l: t("about.s4") },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-5xl text-primary">{s.k}</div>
              <div className="font-mono-label text-muted-foreground mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-32">
        <div className="bg-gradient-card border border-border rounded-sm p-12 md:p-20 text-center">
          <h2 className="font-display text-4xl md:text-5xl mb-6">{t("about.cta.t")}</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">{t("about.cta.d")}</p>
          <Link to="/booking" className="inline-flex px-8 py-4 bg-gradient-amber text-primary-foreground font-mono-label rounded-sm hover:shadow-glow transition-smooth">
            {t("about.cta.b")}
          </Link>
        </div>
      </section>
    </>
  );
};

export default About;
