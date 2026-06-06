import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Crosshair, Shield, Code, ChevronDown, ArrowRight } from "lucide-react";
import HexGridBackground from "@/components/HexGridBackground";
import ParticleStream from "@/components/ParticleStream";
import ServiceCard from "@/components/ServiceCard";
import MetricCard from "@/components/MetricCard";
import PulseDot from "@/components/PulseDot";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const servicesRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const communityRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Glitch effect on hero title
    const glitchInterval = setInterval(() => {
      const el = heroTitleRef.current;
      if (!el) return;
      el.style.textShadow = "-4px 0 #00f0ff, 4px 0 #ff1e27";
      el.style.transform = "translateX(2px)";
      setTimeout(() => {
        el.style.textShadow = "none";
        el.style.transform = "translateX(-1px)";
        setTimeout(() => {
          el.style.transform = "translateX(0)";
        }, 50);
      }, 100);
    }, 6000 + Math.random() * 3000);

    // Scroll-triggered reveals
    const sections = [
      servicesRef.current,
      metricsRef.current,
      communityRef.current,
      contactRef.current,
    ];

    sections.forEach((section) => {
      if (!section) return;
      const items = section.querySelectorAll(".reveal-item");
      gsap.fromTo(
        items,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          },
        }
      );
    });

    return () => {
      clearInterval(glitchInterval);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="bg-[#050508] text-white relative">
      {/* ── HERO SECTION ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <HexGridBackground />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          {/* Status indicators */}
          <div className="flex items-center justify-center gap-6 mb-8 flex-wrap">
            <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#ff1e27]">
              <PulseDot color="red" size={8} />
              SISTEMA ACTIVO
            </span>
            <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff]">
              <PulseDot color="cyan" size={8} />
              RD // DOMINICAN REPUBLIC
            </span>
            <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#daffde]">
              <PulseDot color="green" size={8} />
              COMUNIDAD: 150+ OPERADORES
            </span>
          </div>

          {/* Hero title with glitch */}
          <h1
            ref={heroTitleRef}
            className="text-[clamp(2.5rem,6vw,4.5rem)] font-black uppercase tracking-[0.15em] leading-tight transition-transform duration-75"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            <span className="text-[#ff1e27]">RED</span>
            <span className="text-white">POINT</span>{" "}
            <span className="text-[#00f0ff]">RD</span>
          </h1>
          <p
            className="text-[clamp(1rem,2vw,1.5rem)] text-[#8a8f98] mt-2 uppercase tracking-[0.1em]"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            CIBERSEGURIDAD OFENSIVA Y DEFENSIVA
          </p>

          <p className="text-[15px] text-[#8a8f98] mt-6 max-w-2xl mx-auto leading-relaxed">
            Consultoría táctica de ciberseguridad para bancos, fintechs y
            empresas de logística. Operaciones de pentesting, hardening de
            infraestructura y desarrollo seguro.
          </p>

          <div className="flex items-center justify-center gap-4 mt-10 flex-wrap">
            <a
              href="#contacto"
              className="bg-[#ff1e27] text-white px-8 py-3 text-[12px] font-bold uppercase tracking-[0.15em] hover:bg-[#ff1e27]/80 transition-colors duration-300"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              EVALUAR MI SEGURIDAD
            </a>
            <Link
              to="/comunidad"
              className="border border-[rgba(0,240,255,0.4)] text-[#00f0ff] px-8 py-3 text-[12px] font-bold uppercase tracking-[0.15em] hover:bg-[#00f0ff]/10 transition-colors duration-300"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              UNIRME A LA COMUNIDAD
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#8a8f98]/40">
          <span className="text-[10px] font-mono tracking-widest uppercase">
            [ SCROLL TO BREACH ]
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* ── SERVICES SECTION ── */}
      <section
        id="servicios"
        ref={servicesRef}
        className="relative py-24 lg:py-32 border-t border-[rgba(255,30,39,0.15)]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 reveal-item">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] block mb-3">
              // CAPACIDADES_TACTICAS
            </span>
            <h2
              className="text-[clamp(1.8rem,4vw,3rem)] font-bold text-white uppercase tracking-[0.1em]"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              NUESTROS PILARES DE INGENIERÍA
            </h2>
            <p className="text-[15px] text-[#8a8f98] mt-3 max-w-xl mx-auto">
              Tres vectores de operación para blindar tu infraestructura digital
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="reveal-item">
              <ServiceCard
                index="01 // SEG_OFENSIVA"
                title="PENETRATION TESTING & ETHICAL HACKING"
                description="Evaluación proactiva y controlada de tus entornos expuestos. Identificamos vulnerabilidades críticas, fallas de configuración y brechas lógicas antes de que sean explotadas por actores maliciosos. Simulamos ataques reales para fortalecer tus defensas."
                icon={<Crosshair className="w-8 h-8" />}
                accent="red"
              />
            </div>
            <div className="reveal-item">
              <ServiceCard
                index="02 // INFRAESTRUCTURA"
                title="TECNOLOGÍAS DE LA INFORMACIÓN & AUDITORÍA"
                description="Hardening estricto de servidores, análisis exhaustivo de topologías de red y robustecimiento de configuraciones lógicas para blindar el almacenamiento de datos críticos de tu empresa frente a intrusiones remotas y accesos no autorizados."
                icon={<Shield className="w-8 h-8" />}
                accent="cyan"
              />
            </div>
            <div className="reveal-item">
              <ServiceCard
                index="03 // DEVSECOPS"
                title="PROGRAMACIÓN Y DESARROLLO SEGURO"
                description="Análisis estático (SAST) y dinámico (DAST) de código fuente para garantizar que tus aplicaciones y plataformas comerciales nazcan libres de fallas operativas o desbordamientos de memoria desde su arquitectura inicial."
                icon={<Code className="w-8 h-8" />}
                accent="green"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── THREAT INTELLIGENCE STREAM ── */}
      <section className="relative h-[60vh] overflow-hidden">
        <ParticleStream />
        <div className="absolute bottom-0 left-0 z-10 p-8 lg:p-16 max-w-lg">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] block mb-3">
            // INTELIGENCIA_DE_AMENAZAS
          </span>
          <h2
            className="text-[clamp(1.2rem,2.5vw,1.8rem)] font-bold text-white uppercase tracking-[0.08em] mb-4"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            MONITOREO CONTINUO DE AMENAZAS
          </h2>
          <p className="text-[13px] text-[#8a8f98] leading-relaxed">
            Nuestros operadores monitorean activamente el panorama de amenazas
            global. Analizamos patrones de ataque, indicadores de compromiso
            (IoC) y vulnerabilidades zero-day para mantener a nuestra comunidad
            y clientes un paso adelante del adversario.
          </p>
        </div>
      </section>

      {/* ── METRICS DASHBOARD ── */}
      <section
        id="nosotros"
        ref={metricsRef}
        className="py-24 lg:py-32 bg-[#0a0a0d] border-t border-[rgba(255,30,39,0.1)]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 reveal-item">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] block mb-3">
              // PANEL_EJECUTIVO
            </span>
            <h2
              className="text-[clamp(1.8rem,4vw,3rem)] font-bold text-white uppercase tracking-[0.1em]"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              MÉTRICAS DE IMPACTO COLECTIVO
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="reveal-item">
              <MetricCard
                value={150}
                label="OPERADORES CERTIFICADOS ACTIVOS"
                color="red"
              />
            </div>
            <div className="reveal-item">
              <MetricCard
                value={45}
                label="CERTIFICACIONES GLOBALES COMBINADAS"
                color="cyan"
              />
            </div>
            <div className="reveal-item">
              <MetricCard
                value={25}
                label="AUDITORÍAS DE INFRAESTRUCTURA CRÍTICA"
                color="green"
              />
            </div>
            <div className="reveal-item">
              <MetricCard
                value={100}
                label="VULNERABILIDADES CRÍTICAS MITIGADAS"
                color="red"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── COMMUNITY TEASER ── */}
      <section ref={communityRef} className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="reveal-item">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] block mb-3">
                // COMUNIDAD_DE_OPERADORES
              </span>
              <h2
                className="text-[clamp(1.8rem,4vw,3rem)] font-bold text-white uppercase tracking-[0.1em] mb-4"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                ÚNETE A LA RED DE OPERADORES
              </h2>
              <p className="text-[15px] text-[#8a8f98] leading-relaxed mb-6">
                Regístrate, valida tus certificaciones y escala en el ranking de
                operadores de RedPoint RD. Forma parte de la comunidad de
                ciberseguridad más activa del Caribe.
              </p>
              <div className="flex flex-col gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <PulseDot color="green" size={8} />
                  <span className="text-[12px] text-[#8a8f98]">
                    Sistema de ranking por certificaciones
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <PulseDot color="green" size={8} />
                  <span className="text-[12px] text-[#8a8f98]">
                    Validación automática de credenciales Credly
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <PulseDot color="green" size={8} />
                  <span className="text-[12px] text-[#8a8f98]">
                    Ficha técnica operativa personalizada
                  </span>
                </div>
              </div>
              <Link
                to="/comunidad"
                className="inline-flex items-center gap-2 bg-[#ff1e27] text-white px-8 py-3 text-[12px] font-bold uppercase tracking-[0.15em] hover:bg-[#ff1e27]/80 transition-colors duration-300"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                UNIRME AHORA
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="reveal-item flex justify-center">
              <img
                src="/assets/hud-canvas-randy.png"
                alt="Operator HUD Canvas"
                className="rounded border border-[rgba(255,30,39,0.2)] shadow-[0_0_40px_rgba(255,30,39,0.15)] max-w-md w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT / CTA ── */}
      <section
        id="contacto"
        ref={contactRef}
        className="relative py-24 lg:py-32 bg-[#0a0a0d] border-t border-[rgba(255,30,39,0.1)]"
      >
        <div className="absolute inset-0 opacity-5">
          <HexGridBackground />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <div className="reveal-item">
            <h2
              className="text-[clamp(1.8rem,4vw,3rem)] font-bold text-white uppercase tracking-[0.1em] mb-4"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              ¿LISTO PARA BLINDAR TU INFRAESTRUCTURA?
            </h2>
            <p className="text-[15px] text-[#8a8f98] leading-relaxed mb-8 max-w-xl mx-auto">
              Contacta a nuestro equipo de operaciones para una evaluación de
              seguridad personalizada.
            </p>
            <a
              href="mailto:info@redpointrd.org"
              className="inline-block bg-[#ff1e27] text-white px-10 py-4 text-[12px] font-bold uppercase tracking-[0.15em] hover:bg-[#ff1e27]/80 transition-colors duration-300"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              INICIAR EVALUACIÓN DE SEGURIDAD
            </a>
            <p className="mt-6">
              <Link
                to="/comunidad"
                className="text-[13px] text-[#00f0ff] hover:underline"
              >
                o únete a la comunidad de operadores →
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
