import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { Menu, X, Shield, LogOut, User } from "lucide-react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: "SERVICIOS", href: "/#servicios" },
    { label: "COMUNIDAD", href: "/comunidad" },
    { label: "NOSOTROS", href: "/#nosotros" },
    { label: "CONTACTO", href: "/#contacto" },
  ];

  const scrollToSection = (href: string) => {
    if (href.startsWith("/#")) {
      const id = href.replace("/#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#050508]/90 backdrop-blur-md border-b border-[rgba(255,30,39,0.2)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/assets/logo-transparent.png"
              alt="RedPoint"
              className="h-10 w-auto"
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              link.href.startsWith("/#") ? (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8a8f98] hover:text-[#00f0ff] transition-colors duration-300"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8a8f98] hover:text-[#00f0ff] transition-colors duration-300"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#ff1e27] hover:text-[#ff1e27]/80 transition-colors"
                  >
                    <Shield className="inline w-3 h-3 mr-1" />
                    ADMIN
                  </Link>
                )}
                <Link
                  to="/dashboard"
                  className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] hover:text-[#00f0ff]/80 transition-colors flex items-center gap-1"
                >
                  <User className="w-3 h-3" />
                  {user?.name}
                </Link>
                <button
                  onClick={logout}
                  className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8a8f98] hover:text-[#ff1e27] transition-colors"
                >
                  <LogOut className="inline w-3 h-3 mr-1" />
                  SALIR
                </button>
              </div>
            ) : (
              <Link
                to="/comunidad"
                className="border border-[rgba(255,30,39,0.4)] text-[#ff1e27] px-4 py-2 text-[11px] font-mono uppercase tracking-[0.15em] hover:bg-[#ff1e27]/10 hover:border-[rgba(255,30,39,0.6)] transition-all duration-300"
              >
                INGRESAR AL CUARTEL
              </Link>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-[#00f0ff]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 bg-[#050508]/98 backdrop-blur-lg z-40 flex flex-col items-center justify-center gap-8">
          {navLinks.map((link) =>
            link.href.startsWith("/#") ? (
              <button
                key={link.label}
                onClick={() => {
                  scrollToSection(link.href);
                  setMobileOpen(false);
                }}
                className="text-lg font-mono uppercase tracking-[0.2em] text-[#8a8f98] hover:text-[#00f0ff] transition-colors"
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-lg font-mono uppercase tracking-[0.2em] text-[#8a8f98] hover:text-[#00f0ff] transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="text-lg font-mono uppercase tracking-[0.2em] text-[#00f0ff]"
              >
                MI PERFIL
              </Link>
              {isAdmin && (
                <Link
                  to="/admin"
                  className="text-lg font-mono uppercase tracking-[0.2em] text-[#ff1e27]"
                >
                  PANEL ADMIN
                </Link>
              )}
              <button
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="text-lg font-mono uppercase tracking-[0.2em] text-[#ff1e27]"
              >
                CERRAR SESIÓN
              </button>
            </>
          ) : (
            <Link
              to="/comunidad"
              className="border border-[rgba(255,30,39,0.4)] text-[#ff1e27] px-6 py-3 text-lg font-mono uppercase tracking-[0.15em]"
            >
              INGRESAR AL CUARTEL
            </Link>
          )}
        </div>
      )}
    </>
  );
}
