import { useMemo, useState } from "react";
import { cars } from "@/data/cars";
import CarCard from "@/components/CarCard";
import { useI18n } from "@/i18n/I18nProvider";

const categories = ["All", "Sedan", "SUV", "Coupe", "Convertible", "Sports", "Crossover"] as const;

const Cars = () => {
  const { t } = useI18n();
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const filtered = useMemo(
    () => (filter === "All" ? cars : cars.filter((c) => c.category === filter)),
    [filter]
  );

  return (
    <>
      <section className="container pt-20 pb-12 border-b border-border/50">
        <div className="font-mono-label text-primary mb-4">{t("cars.tag")} · {cars.length} {t("cars.cars")}</div>
        <h1 className="font-display text-5xl md:text-7xl max-w-3xl text-balance">{t("cars.title")}</h1>
        <p className="mt-6 text-muted-foreground max-w-xl">{t("cars.sub")}</p>
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-mono-label px-4 py-2 rounded-sm border transition-smooth ${
                filter === cat
                  ? "bg-gradient-amber text-primary-foreground border-transparent"
                  : "border-border text-muted-foreground hover:border-primary hover:text-foreground"
              }`}
            >
              {t(`cat.${cat}`)}
            </button>
          ))}
        </div>
      </section>

      <section className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-20">{t("cars.empty")}</p>
        )}
      </section>
    </>
  );
};

export default Cars;
