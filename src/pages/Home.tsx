import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Shield, Sparkles, KeyRound } from "lucide-react";
import heroCar from "@/assets/hero-car.jpg";
import { cars } from "@/data/cars";
import CarCard from "@/components/CarCard";
import { useI18n } from "@/i18n/I18nProvider";

const Home = () => {
  const { t } = useI18n();
  return (
    <>
      <section className="relative -mt-20 h-[100vh] min-h-[640px] flex items-end overflow-hidden">
        <img src={heroCar} alt="Luxury black coupe at dusk" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="container relative pb-24 md:pb-32 z-10">
          <div className="max-w-3xl animate-fade-up">
            <div className="font-mono-label text-primary mb-6">{t("hero.tag")}</div>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-balance">
              {t("hero.title1")} <em className="text-primary not-italic">{t("hero.title2")}</em>
            </h1>
            <p className="mt-8 text-lg text-foreground/80 max-w-xl leading-relaxed">{t("hero.sub")}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/cars" className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-amber text-primary-foreground font-mono-label rounded-sm hover:shadow-glow transition-smooth">
                {t("hero.cta1")} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/booking" className="inline-flex items-center gap-3 px-8 py-4 border border-foreground/30 text-foreground font-mono-label rounded-sm hover:bg-foreground/10 transition-smooth">
                {t("hero.cta2")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-24 grid md:grid-cols-4 gap-10 border-b border-border/50">
        {[
          { icon: Sparkles, label: t("phil.curated"), text: t("phil.curatedT") },
          { icon: KeyRound, label: t("phil.door"), text: t("phil.doorT") },
          { icon: Shield, label: t("phil.allin"), text: t("phil.allinT") },
          { icon: Calendar, label: t("phil.flex"), text: t("phil.flexT") },
        ].map(({ icon: Icon, label, text }) => (
          <div key={label} className="space-y-3">
            <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
            <div className="font-mono-label text-primary">{label}</div>
            <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
          </div>
        ))}
      </section>

      <section className="container py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="font-mono-label text-primary mb-3">{t("fleet.tag")}</div>
            <h2 className="font-display text-4xl md:text-6xl">{t("fleet.title")}</h2>
          </div>
          <Link to="/cars" className="hidden md:inline-flex items-center gap-2 font-mono-label hover:text-primary transition-smooth">
            {t("fleet.viewAll")} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.slice(0, 3).map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      </section>

      <section className="container pb-24">
        <div className="rounded-sm bg-gradient-card border border-border p-12 md:p-20 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative max-w-2xl">
            <div className="font-mono-label text-primary mb-4">{t("cta.tag")}</div>
            <h2 className="font-display text-4xl md:text-5xl mb-6">{t("cta.title")}</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">{t("cta.sub")}</p>
            <Link to="/booking" className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-amber text-primary-foreground font-mono-label rounded-sm hover:shadow-glow transition-smooth">
              {t("cta.btn")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
