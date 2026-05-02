import { Link, NavLink, Outlet } from "react-router-dom";
import { useI18n } from "@/i18n/I18nProvider";
import LanguageSwitcher from "./LanguageSwitcher";

const SiteLayout = () => {
  const { t } = useI18n();
  const navLinks = [
    { to: "/", label: t("nav.home") },
    { to: "/cars", label: t("nav.fleet") },
    { to: "/booking", label: t("nav.book") },
    { to: "/about", label: t("nav.about") },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/50">
        <div className="container flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-sm bg-gradient-amber flex items-center justify-center">
              <span className="font-display font-black text-primary-foreground text-lg">M</span>
            </div>
            <span className="font-display text-xl tracking-tight">Maison<span className="text-primary">.</span>Auto</span>
          </Link>
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `font-mono-label transition-smooth hover:text-primary ${
                    isActive ? "text-primary" : "text-foreground/70"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <LanguageSwitcher />
            <Link
              to="/booking"
              className="hidden sm:inline-flex font-mono-label px-5 py-3 bg-gradient-amber text-primary-foreground rounded-sm hover:shadow-glow transition-smooth"
            >
              {t("nav.reserve")}
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <footer className="border-t border-border/50 mt-32">
        <div className="container py-16 grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="font-display text-2xl mb-4">Maison<span className="text-primary">.</span>Auto</div>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              {t("hero.sub")}
            </p>
          </div>
          <div>
            <div className="font-mono-label text-primary mb-4">Explore</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {navLinks.map((l) => (
                <li key={l.to}><Link to={l.to} className="hover:text-foreground transition-smooth">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-mono-label text-primary mb-4">Contact</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>concierge@maison.auto</li>
              <li>+212 5 22 00 01 88</li>
              <li>Casablanca · Marrakech · Rabat</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/50">
          <div className="container py-6 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Maison Auto.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SiteLayout;
