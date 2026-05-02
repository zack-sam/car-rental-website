import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Gauge, Users, Fuel, Cog } from "lucide-react";
import { getCar } from "@/data/cars";
import { useI18n } from "@/i18n/I18nProvider";
import { useCurrency } from "@/lib/currency";

const CarDetails = () => {
  const { t } = useI18n();
  const { format } = useCurrency();
  const { id } = useParams();
  const car = getCar(id ?? "");
  if (!car) return <Navigate to="/cars" replace />;

  const specs = [
    { icon: Users, label: t("details.specs.seats"), value: car.seats },
    { icon: Cog, label: t("details.specs.trans"), value: car.transmission },
    { icon: Fuel, label: t("details.specs.fuel"), value: car.fuel },
    { icon: Gauge, label: t("details.specs.top"), value: `${car.topSpeed} km/h` },
  ];

  return (
    <article className="container py-12">
      <Link to="/cars" className="inline-flex items-center gap-2 font-mono-label text-muted-foreground hover:text-primary transition-smooth mb-10">
        <ArrowLeft className="w-4 h-4" /> {t("common.back")}
      </Link>

      <div className="grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3">
          <div className="aspect-[4/3] overflow-hidden rounded-sm bg-secondary shadow-elegant">
            <img src={car.image} alt={`${car.brand} ${car.name}`} width={1280} height={896} className="w-full h-full object-cover" />
          </div>
        </div>

        <aside className="lg:col-span-2 lg:sticky lg:top-28 self-start space-y-8">
          <div>
            <div className="font-mono-label text-primary mb-3">{t(`cat.${car.category}`)} · {car.brand}</div>
            <h1 className="font-display text-5xl md:text-6xl leading-none">{car.name}</h1>
            <p className="mt-6 text-muted-foreground leading-relaxed">{car.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-y border-border py-6">
            {specs.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                <div>
                  <div className="font-mono-label text-muted-foreground text-[0.6rem]">{label}</div>
                  <div className="text-sm">{value}</div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="font-mono-label text-primary mb-4">{t("common.included")}</div>
            <ul className="space-y-2">
              {car.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm">
                  <Check className="w-4 h-4 text-primary" /> {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-card border border-border rounded-sm p-6">
            <div className="flex items-baseline justify-between mb-4">
              <div>
                <div className="font-mono-label text-muted-foreground">{t("common.from")}</div>
                <div className="font-display text-4xl text-primary">{format(car.pricePerDay)}<span className="text-base text-muted-foreground">{t("common.day")}</span></div>
              </div>
            </div>
            <Link
              to={`/booking?car=${car.id}`}
              className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-gradient-amber text-primary-foreground font-mono-label rounded-sm hover:shadow-glow transition-smooth"
            >
              {t("details.reserve")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
};

export default CarDetails;
