import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Sun, Moon } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const isRTL = language === "ar";

  const navItems = [
    { path: "/", label: t("home") },
    { path: "/services", label: t("services") },
    { path: "/projects", label: t("projects") },
    { path: "/about", label: t("about") },
    { path: "/contact", label: t("contact") },
    { path: "/booking", label: t("booking") },
  ];

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <div className={`min-h-screen flex flex-col ${isRTL ? "rtl" : "ltr"}`} dir={isRTL ? "rtl" : "ltr"}>
      {/* Header */}
<header className="bg-secondary text-secondary-foreground sticky top-0 z-50 shadow-lg">
  <div className="container mx-auto px-4">
    <div className="flex items-center justify-between h-20">
      {/* Logo */}
      <Link
        to="/"
        className="flex items-center space-x-3 rtl:space-x-reverse min-w-0"
      >
        <img
          src="/akhatib.png.jpg"
          alt={language === "en" ? "Al-Khatib Insulation" : "الخطيب لأعمال العزل"}
          className="h-12 w-12 object-cover rounded-full border-2 border-primary shadow-sm shrink-0"
        />
        <div
          className={`${
            isRTL ? "text-right" : "text-left"
          } truncate leading-tight`}
        >
          <div className="text-base font-bold">
            {language === "en"
              ? "Al-Khatib Insulation"
              : "الخطيب لأعمال العزل"}
          </div>
          <div className="text-xs text-muted-foreground">
            {language === "en"
              ? "Insulation & Maintenance"
              : "للعزل والصيانة"}
          </div>
        </div>
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-6 rtl:space-x-reverse flex-shrink-0">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location.pathname === item.path ? "text-primary" : ""
            }`}
          >
            {item.label}
          </Link>
        ))}

        {/* Theme Toggle */}
        <Button
          variant="outline"
          size="sm"
          onClick={toggleTheme}
          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon className="w-4 h-4" />
          ) : (
            <Sun className="w-4 h-4" />
          )}
        </Button>

        {/* Language Toggle */}
        <Button
          variant="outline"
          size="sm"
          onClick={toggleLanguage}
          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
        >
          {language === "en" ? "العربية" : "English"}
        </Button>

        <a
          href="https://wa.me/962782633162"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            variant="default"
            size="sm"
            className="bg-primary hover:bg-primary/90"
          >
            <Phone className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
            {t("callUs")}
          </Button>
        </a>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-secondary-foreground flex-shrink-0 ml-2"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
      </button>
    </div>

    {/* Mobile Navigation */}
    {isMenuOpen && (
      <nav className="md:hidden pb-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block py-2 px-4 rounded transition-colors ${
              location.pathname === item.path
                ? "bg-primary text-primary-foreground"
                : "hover:bg-secondary/80"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <div className="flex gap-2 px-4 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleTheme}
            className="flex-1 border-primary text-primary"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLanguage}
            className="flex-1 border-primary text-primary"
          >
            {language === "en" ? "العربية" : "English"}
          </Button>
          <a
            href="https://wa.me/962782633162"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
          >
            <Button
              variant="default"
              size="sm"
              className="w-full bg-primary hover:bg-primary/90"
            >
              <Phone className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
              {t("callUs")}
            </Button>
          </a>
        </div>
      </nav>
    )}
  </div>
</header>



      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4 text-primary">
                {language === "en" ? "Al-Khatib Insulation" : "الخطيب لأعمال العزل"}
              </h3>
              <p className="text-sm text-muted-foreground">{t("trustedExperts")}</p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4 text-primary">{t("quickLinks")}</h3>
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block text-sm hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4 text-primary">{t("contactUs")}</h3>
              <div className="space-y-2 text-sm">
                <p>📞 +962 782633162</p>
                <p>📧 info@alkhatibinsulation.com</p>
                <p>📍 {t("jordan")}</p>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-6 text-center text-sm text-muted-foreground space-y-1">
            <p>© 2025 {t("allRightsReserved")}</p>
            <p className="text-xs">{t("engineerSignature")}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/962782633162"
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-6 ${isRTL ? "left-6" : "right-6"} z-50 bg-[#25D366] hover:bg-[#20BA5A] text-white p-4 rounded-full shadow-lg transition-all hover:scale-110`}
        aria-label="WhatsApp"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </div>
  );
};

export default Layout;
