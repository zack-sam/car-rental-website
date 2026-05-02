import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import { cars } from "@/data/cars";
import { toast } from "@/hooks/use-toast";
import { useI18n } from "@/i18n/I18nProvider";
import { useCurrency } from "@/lib/currency";

const MOROCCO_CITIES = [
  "Casablanca", "Rabat", "Marrakech", "Fès", "Tangier", "Agadir", "Meknès",
  "Oujda", "Kenitra", "Tetouan", "Salé", "Mohammedia", "El Jadida", "Nador",
  "Beni Mellal", "Khouribga", "Safi", "Essaouira", "Ouarzazate", "Errachidia",
  "Taza", "Settat", "Larache", "Khemisset", "Guelmim", "Berrechid",
  "Taroudant", "Dakhla", "Laâyoune", "Ifrane", "Chefchaouen", "Al Hoceima",
  "Tiznit", "Sidi Ifni", "Berkane", "Taourirt", "Sefrou", "Azrou",
  "Midelt", "Tan-Tan", "Zagora", "Fnideq", "Martil", "Asilah",
];

const Booking = () => {
  const { t } = useI18n();
  const { format } = useCurrency();
  const [params] = useSearchParams();
  const initialCar = params.get("car") ?? cars[0].id;

  const [carId, setCarId] = useState(initialCar);
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [location, setLocation] = useState(MOROCCO_CITIES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const car = cars.find((c) => c.id === carId)!;
  const today = new Date().toISOString().split("T")[0];
  const days = useMemo(() => {
    if (!pickup || !dropoff) return 0;
    const d = (new Date(dropoff).getTime() - new Date(pickup).getTime()) / 86400000;
    return Math.max(0, Math.round(d));
  }, [pickup, dropoff]);
  const total = days * car.pricePerDay;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (days <= 0) {
      toast({ title: t("book.invalid.title"), description: t("book.invalid.desc") });
      return;
    }
    setSubmitted(true);
    const dayWord = days > 1 ? t("book.days_plural") : t("book.day");
    toast({ title: t("book.toast.title"), description: `${car.name} · ${days} ${dayWord} · ${location}` });
  };

  if (submitted) {
    const dayWord = days > 1 ? t("book.days_plural") : t("book.day");
    return (
      <div className="container py-32 text-center max-w-xl">
        <div className="w-16 h-16 mx-auto rounded-full bg-gradient-amber flex items-center justify-center mb-8">
          <Check className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-5xl mb-4">{t("book.success.title")}</h1>
        <p className="text-muted-foreground mb-2">
          {t("book.success.sub")} <span className="text-foreground">{car.name}</span> · {location} {t("book.success.sub2")}
        </p>
        <p className="font-mono-label text-primary mt-8">{format(total)} · {days} {dayWord}</p>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="font-mono-label text-primary mb-4">{t("book.tag")}</div>
      <h1 className="font-display text-5xl md:text-6xl mb-12">{t("book.title")}</h1>

      <form onSubmit={onSubmit} className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <Field label={t("book.choose")}>
            <div className="grid sm:grid-cols-2 gap-3">
              {cars.map((c) => (
                <label key={c.id} className={`cursor-pointer rounded-sm border p-4 flex gap-4 items-center transition-smooth ${carId === c.id ? "border-primary bg-secondary" : "border-border hover:border-primary/50"}`}>
                  <input type="radio" name="car" className="sr-only" checked={carId === c.id} onChange={() => setCarId(c.id)} />
                  <img src={c.image} alt={c.name} className="w-20 h-14 object-cover rounded-sm" loading="lazy" />
                  <div className="flex-1">
                    <div className="font-display text-lg leading-tight">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.brand}</div>
                  </div>
                  <div className="font-mono-label text-primary">{format(c.pricePerDay)}</div>
                </label>
              ))}
            </div>
          </Field>

          <div className="grid sm:grid-cols-2 gap-6">
            <Field label={t("book.pickup")}>
              <input type="date" required min={today} value={pickup} onChange={(e) => setPickup(e.target.value)} className="input-field" />
            </Field>
            <Field label={t("book.dropoff")}>
              <input type="date" required min={pickup || today} value={dropoff} onChange={(e) => setDropoff(e.target.value)} className="input-field" />
            </Field>
          </div>

          <Field label={t("book.city")}>
            <select value={location} onChange={(e) => setLocation(e.target.value)} className="input-field">
              {MOROCCO_CITIES.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </Field>

          <div className="grid sm:grid-cols-2 gap-6">
            <Field label={t("book.name")}>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="Jane Doe" />
            </Field>
            <Field label={t("book.email")}>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="jane@studio.com" />
            </Field>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 self-start">
          <div className="bg-gradient-card border border-border rounded-sm p-6">
            <img src={car.image} alt={car.name} className="w-full aspect-[4/3] object-cover rounded-sm mb-6" loading="lazy" />
            <div className="font-mono-label text-primary mb-1">{car.category}</div>
            <h3 className="font-display text-3xl">{car.name}</h3>
            <p className="text-sm text-muted-foreground">{car.brand}</p>

            <div className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
              <Row label={t("book.rate")} value={format(car.pricePerDay)} />
              <Row label={t("book.days")} value={String(days || "—")} />
              <Row label={t("book.insurance")} value={t("common.included")} />
              <Row label={t("book.delivery")} value={t("common.included")} />
            </div>
            <div className="mt-4 pt-4 border-t border-border flex items-baseline justify-between">
              <span className="font-mono-label text-muted-foreground">{t("common.total")}</span>
              <span className="font-display text-3xl text-primary">{format(total)}</span>
            </div>

            <button type="submit" className="mt-6 w-full px-6 py-4 bg-gradient-amber text-primary-foreground font-mono-label rounded-sm hover:shadow-glow transition-smooth">
              {t("book.confirm")}
            </button>
          </div>
        </aside>
      </form>

      <style>{`
        .input-field {
          width: 100%;
          background: hsl(var(--input));
          border: 1px solid hsl(var(--border));
          color: hsl(var(--foreground));
          padding: 0.875rem 1rem;
          border-radius: 0.125rem;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .input-field:focus { border-color: hsl(var(--primary)); }
      `}</style>
    </div>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="font-mono-label text-primary block mb-3">{label}</span>
    {children}
  </label>
);

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between text-muted-foreground">
    <span>{label}</span>
    <span className="text-foreground">{value}</span>
  </div>
);

export default Booking;
