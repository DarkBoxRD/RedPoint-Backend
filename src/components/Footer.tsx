import { Link } from "react-router";
import { MapPin, Mail, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#000000] border-t border-[rgba(255,30,39,0.2)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <img
              src="/assets/logo-transparent.png"
              alt="RedPoint RD Cybersecurity"
              className="h-12 w-auto"
            />
            <p className="text-[11px] text-[#8a8f98]/50 font-mono tracking-wider">
              &copy; 2026 REDPOINT CYBERSECURITY
              <br />
              TODOS LOS DERECHOS RESERVADOS
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-4">
              NAVEGACIÓN
            </h4>
            {[
              { label: "Servicios", href: "/#servicios" },
              { label: "Comunidad", href: "/comunidad" },
              { label: "Nosotros", href: "/#nosotros" },
              { label: "Contacto", href: "/#contacto" },
            ].map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="block text-[12px] text-[#8a8f98] hover:text-[#00f0ff] transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="space-y-3">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-4">
              CONECTA
            </h4>
            <a
              href="#"
              className="flex items-center gap-2 text-[12px] text-[#8a8f98] hover:text-[#00f0ff] transition-colors"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-[12px] text-[#8a8f98] hover:text-[#00f0ff] transition-colors"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a
              href="mailto:info@redpointrd.org"
              className="flex items-center gap-2 text-[12px] text-[#8a8f98] hover:text-[#00f0ff] transition-colors"
            >
              <Mail className="w-4 h-4" /> info@redpointrd.org
            </a>
            <p className="flex items-center gap-2 text-[10px] font-mono text-[#00f0ff] tracking-wider pt-2">
              <MapPin className="w-3 h-3" />
              SANTO DOMINGO, REPÚBLICA DOMINICANA
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[rgba(255,30,39,0.1)] flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#daffde]">
            SEGURIDAD COMPROBADA
          </span>
          <img
            src="/assets/logo-transparent.png"
            alt="RedPoint"
            className="h-6 w-auto opacity-40"
          />
        </div>
      </div>
    </footer>
  );
}
