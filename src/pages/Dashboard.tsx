import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import {
  Shield, Award, Send, AlertCircle, CheckCircle, LogOut,
  TrendingUp, BookOpen, Target, Code, Wifi
} from "lucide-react";
import PulseDot from "@/components/PulseDot";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const token = localStorage.getItem("rp_operator_token") || "";
  const [certForm, setCertForm] = useState({ certId: 1, credlyUrl: "" });
  const [certMsg, setCertMsg] = useState<{ type: "error" | "success"; text: string } | null>(null);

  const hudCardRef = useRef<HTMLDivElement>(null);
  const ring1Ref = useRef<HTMLDivElement>(null);
  const ring2Ref = useRef<HTMLDivElement>(null);
  const ring3Ref = useRef<HTMLDivElement>(null);

  // GSAP-like radar animation using requestAnimationFrame
  useEffect(() => {
    let raf1 = 0;
    let start = performance.now();

    const animate = () => {
      const t = (performance.now() - start) * 0.001;

      if (ring1Ref.current) {
        ring1Ref.current.style.opacity = String(0.2 + Math.sin(t * 1.5) * 0.15);
        ring1Ref.current.style.transform = `scale(${1 + Math.sin(t * 1.5) * 0.05})`;
      }
      if (ring2Ref.current) {
        ring2Ref.current.style.transform = `rotate(${t * 30}deg)`;
      }
      if (ring3Ref.current) {
        ring3Ref.current.style.transform = `rotate(${-t * 45}deg)`;
      }

      raf1 = requestAnimationFrame(animate);
    };

    raf1 = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf1);
  }, []);

  // Fetch operator data
  const { data: operator, refetch: refetchOp } = trpc.operator.me.useQuery(undefined, {
    enabled: !!user && user.source === "local",
  });

  const { data: profile } = trpc.operator.profile.useQuery(
    { id: user?.id || 0 },
    { enabled: !!user && user.source === "local" && user.id > 0 }
  );

  const { data: certList } = trpc.operator.certifications.useQuery();

  const { data: myCerts, refetch: refetchCerts } = trpc.operator.myCerts.useQuery(
    { operatorId: user?.id || 0, token },
    { enabled: !!user && user.source === "local" && !!token && user.id > 0 }
  );

  const submitCert = trpc.operator.submitCert.useMutation({
    onSuccess: () => {
      setCertMsg({ type: "success", text: "Certificación enviada para validación." });
      setCertForm({ certId: 1, credlyUrl: "" });
      refetchCerts();
      refetchOp();
    },
    onError: (err) => {
      setCertMsg({ type: "error", text: err.message });
    },
  });

  const handleCertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCertMsg(null);
    if (!user || user.source !== "local") return;
    submitCert.mutate({
      operatorId: user.id,
      certificationId: certForm.certId,
      credlyUrl: certForm.credlyUrl,
      token,
    });
  };

  const inputClasses =
    "w-full bg-[#050508] border border-[rgba(255,30,39,0.25)] px-4 py-3 text-[13px] text-white focus:border-[#00f0ff] focus:outline-none transition-all font-mono placeholder:text-[#3a3a42]";

  if (!user) {
    return (
      <div className="bg-[#050508] text-white min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-12 h-12 text-[#ff1e27] mx-auto mb-4" />
          <h2 className="text-xl font-bold uppercase tracking-wider mb-2" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            ACCESO RESTRINGIDO
          </h2>
          <p className="text-[13px] text-[#8a8f98] mb-6">
            Debes iniciar sesión para acceder al panel de operador.
          </p>
          <a
            href="/comunidad"
            className="bg-[#ff1e27] text-white px-6 py-2 text-[11px] font-bold uppercase tracking-widest hover:bg-[#ff1e27]/80 transition-colors"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            INGRESAR
          </a>
        </div>
      </div>
    );
  }

  const approvedCerts = myCerts?.filter((c) => c.validationStatus === "aprobado") || [];
  const pendingCerts = myCerts?.filter((c) => c.validationStatus === "pendiente") || [];

  return (
    <div className="bg-[#050508] text-white min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] block mb-1">
              // PANEL_DE_OPERADOR
            </span>
            <h1
              className="text-2xl font-bold uppercase tracking-[0.1em]"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              BIENVENIDO,{" "}
              <span className="text-[#ff1e27]">
                {user.name.toUpperCase()}
              </span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-[#daffde]">
              <PulseDot color="green" size={8} />
              EN LÍNEA
            </span>
            <button
              onClick={logout}
              className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-[#8a8f98] hover:text-[#ff1e27] transition-colors border border-[rgba(255,30,39,0.3)] px-3 py-2"
            >
              <LogOut className="w-3 h-3" />
              CERRAR SESIÓN
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* ── LEFT: HUD CANVAS PREVIEW ── */}
          <div className="lg:col-span-7">
            <div className="border border-[rgba(255,30,39,0.2)] bg-[#0a0a0d] p-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff]">
                  // FICHA_TECNICA_OPERATIVA
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#daffde]">
                  <PulseDot color="green" size={6} /> VISTA PREVIA
                </span>
              </div>

              {/* Scaled HUD Card */}
              <div className="overflow-hidden flex justify-center">
                <div
                  ref={hudCardRef}
                  className="w-[1280px] h-[720px] bg-black border-2 border-[#1a1a1f] p-8 flex flex-col justify-between relative shadow-[0_0_50px_rgba(0,0,0,0.8)] origin-center"
                  style={{ transform: "scale(0.42)", margin: "-180px -260px" }}
                >
                  {/* HUD corners */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#ff1e27]" />
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#3a3a42]" />
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#3a3a42]" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#ff1e27]" />

                  {/* Header */}
                  <div className="flex justify-between items-start border-b border-[#1a1a1f] pb-4">
                    <div>
                      <h1 className="text-3xl font-black tracking-widest text-white flex items-center gap-2" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                        RED<span className="text-[#ff1e27]">POINT</span>
                      </h1>
                      <p className="text-[10px] text-[#00f0ff] tracking-[0.4em] font-bold">
                        COMUNIDAD • CIBERSEGURIDAD
                      </p>
                    </div>
                    <div className="text-right font-mono text-[10px] text-[#5a5a62] space-y-1">
                      <div>
                        SYS_ID:{" "}
                        <span className="text-white font-bold">RP-MEMBER-v2.6</span>
                      </div>
                      <div>
                        STATUS:{" "}
                        <span className="text-[#daffde] font-bold animate-pulse">
                          ONLINE
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="grid grid-cols-12 gap-8 my-auto items-center">
                    {/* Left data panel */}
                    <div className="col-span-7 space-y-6">
                      <div className="space-y-1">
                        <p className="text-[#00f0ff] font-bold text-xs tracking-wider">
                          ¡HOLA! SOY
                        </p>
                        <div className="bg-[#050508]/80 border border-[#1a1a1f] p-4 rounded-sm relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-1 h-full bg-[#ff1e27]" />
                          <span
                            className="text-4xl font-black tracking-wider text-white uppercase block"
                            style={{ fontFamily: "'Orbitron', sans-serif" }}
                          >
                            {profile?.fullName || user.name || "TU NOMBRE"}
                          </span>
                        </div>
                        <p className="text-[10px] text-[#5a5a62] tracking-widest uppercase font-bold mt-1">
                          MIEMBRO DE REDPOINT
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[#8a8f98] text-xs font-bold border-b border-[#1a1a1f] pb-1">
                          <span className="w-2 h-2 rounded-full bg-[#ff1e27] inline-block" />
                          CORE HACKER STATUS
                        </div>
                        <p className="text-xs text-[#b0b0b8] italic max-w-xl leading-relaxed">
                          &ldquo;{profile?.motto || operator?.motto || "Configura tu lema personal"}&rdquo;
                        </p>
                      </div>

                      {/* Skills */}
                      <div className="space-y-2">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#00f0ff]">
                          // MATRIZ_HABILIDADES
                        </div>
                        {[
                          { label: "PENTESTING OFENSIVO", value: profile?.skillPentesting || operator?.skillPentesting || 50, color: "#ff1e27" },
                          { label: "ANÁLISIS DE REDES", value: profile?.skillNetwork || operator?.skillNetwork || 50, color: "#00f0ff" },
                          { label: "SCRIPTING / PYTHON", value: profile?.skillScripting || operator?.skillScripting || 50, color: "#daffde" },
                        ].map((skill) => (
                          <div key={skill.label} className="space-y-1">
                            <div className="flex justify-between text-[10px] text-[#8a8f98]">
                              <span>{skill.label}</span>
                              <span>{skill.value}%</span>
                            </div>
                            <div className="w-full h-1 bg-[#1a1a1f] rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-1000"
                                style={{
                                  width: `${skill.value}%`,
                                  backgroundColor: skill.color,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right: Cyber-radar & avatar */}
                    <div className="col-span-5 flex justify-center relative">
                      <div className="w-64 h-64 relative flex justify-center items-center">
                        <div
                          ref={ring1Ref}
                          className="absolute inset-0 rounded-full border border-[rgba(0,240,255,0.2)] shadow-[0_0_30px_rgba(0,240,255,0.1)]"
                        />
                        <div
                          ref={ring2Ref}
                          className="absolute w-[90%] h-[90%] rounded-full border-2 border-dashed border-[rgba(255,30,39,0.4)]"
                        />
                        <div
                          ref={ring3Ref}
                          className="absolute w-[80%] h-[80%] rounded-full border border-[#1a1a1f] border-t-[#00f0ff] border-b-[rgba(0,240,255,0.3)]"
                        />
                        <div className="w-[65%] h-[65%] rounded-full bg-[#050508] border-2 border-[#1a1a1f] overflow-hidden relative z-10 flex justify-center items-center shadow-[inset_0_0_20px_rgba(0,0,0,0.9)]">
                          <img
                            src={operator?.avatarUrl || "/assets/logo-transparent.png"}
                            alt="Avatar"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom block */}
                  <div className="grid grid-cols-3 gap-6 border-t border-[#1a1a1f] pt-4 items-start">
                    <div className="space-y-1">
                      <h4 className="text-[10px] text-[#ff1e27] font-bold tracking-widest uppercase">
                        &gt;_ MI TRAYECTORIA
                      </h4>
                      <p className="text-[11px] text-[#8a8f98] leading-relaxed">
                        {profile?.bio1 || operator?.bio1 || "Configura tu trayectoria..."}
                      </p>
                    </div>
                    <div className="space-y-1 border-x border-[#1a1a1f] px-4">
                      <h4 className="text-[10px] text-[#00f0ff] font-bold tracking-widest uppercase">
                        &gt;_ MI ENFOQUE
                      </h4>
                      <p className="text-[11px] text-[#8a8f98] leading-relaxed">
                        {profile?.bio2 || operator?.bio2 || "Configura tu enfoque..."}
                      </p>
                    </div>
                    <div className="space-y-1 text-right">
                      <h4 className="text-[10px] text-[#5a5a62] font-bold tracking-widest uppercase">
                        RANKING_POINTS
                      </h4>
                      <div className="text-sm font-black text-[#00f0ff] tracking-widest mt-1" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                        {String(profile?.rankingPoints || operator?.rankingPoints || 0).padStart(4, "0")}{" "}
                        <span className="text-white text-xs font-normal">PTS</span>
                      </div>
                      <p className="text-[8px] text-[#5a5a62] uppercase tracking-widest">
                        REDPOINT COMMUNITY 2026 | ID SECURE
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications List */}
            <div className="mt-6 border border-[rgba(255,30,39,0.2)] bg-[#0a0a0d] p-4">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-4 h-4 text-[#ff1e27]" />
                <h3
                  className="text-[12px] font-bold uppercase tracking-[0.1em]"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  MIS CERTIFICACIONES
                </h3>
              </div>

              {myCerts && myCerts.length > 0 ? (
                <div className="space-y-2">
                  {myCerts.map((cert) => (
                    <div
                      key={cert.id}
                      className="flex items-center justify-between p-3 border border-[rgba(255,30,39,0.1)] hover:border-[rgba(255,30,39,0.25)] transition-colors"
                    >
                      <div>
                        <p className="text-[12px] font-bold text-white">
                          {cert.certName}
                        </p>
                        <p className="text-[10px] text-[#8a8f98]">
                          {cert.certIssuer} —{" "}
                          <a
                            href={cert.credlyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#00f0ff] hover:underline"
                          >
                            Ver en Credly
                          </a>
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[12px] font-bold text-[#ff1e27]">
                          +{cert.pointsAwarded} pts
                        </span>
                        <span
                          className={`text-[10px] font-mono uppercase tracking-wider px-2 py-1 ${
                            cert.validationStatus === "aprobado"
                              ? "bg-[#daffde]/10 text-[#daffde] border border-[rgba(218,255,222,0.3)]"
                              : cert.validationStatus === "pendiente"
                              ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/30"
                              : "bg-red-500/10 text-red-400 border border-red-500/30"
                          }`}
                        >
                          {cert.validationStatus}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[12px] text-[#8a8f98] font-mono text-center py-4">
                  No has enviado certificaciones aún.
                </p>
              )}
            </div>
          </div>

          {/* ── RIGHT: SUBMIT CERT + STATS ── */}
          <div className="lg:col-span-5 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-[rgba(255,30,39,0.2)] bg-[#0a0a0d] p-4 text-center">
                <TrendingUp className="w-5 h-5 text-[#ff1e27] mx-auto mb-2" />
                <div className="text-2xl font-bold text-[#ff1e27]" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                  {profile?.rankingPoints || operator?.rankingPoints || 0}
                </div>
                <p className="text-[9px] font-mono uppercase tracking-wider text-[#8a8f98]">
                  PUNTOS TOTALES
                </p>
              </div>
              <div className="border border-[rgba(0,240,255,0.2)] bg-[#0a0a0d] p-4 text-center">
                <BookOpen className="w-5 h-5 text-[#00f0ff] mx-auto mb-2" />
                <div className="text-2xl font-bold text-[#00f0ff]" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                  {approvedCerts.length}
                </div>
                <p className="text-[9px] font-mono uppercase tracking-wider text-[#8a8f98]">
                  CERTS APROBADAS
                </p>
              </div>
              <div className="border border-[rgba(218,255,222,0.2)] bg-[#0a0a0d] p-4 text-center">
                <Target className="w-5 h-5 text-[#daffde] mx-auto mb-2" />
                <div className="text-2xl font-bold text-[#daffde]" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                  {pendingCerts.length}
                </div>
                <p className="text-[9px] font-mono uppercase tracking-wider text-[#8a8f98]">
                  PENDIENTES
                </p>
              </div>
              <div className="border border-[rgba(255,30,39,0.2)] bg-[#0a0a0d] p-4 text-center">
                <Code className="w-5 h-5 text-[#ff1e27] mx-auto mb-2" />
                <div className="text-2xl font-bold text-[#ff1e27]" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                  {String(user?.id || 0).padStart(3, "0")}
                </div>
                <p className="text-[9px] font-mono uppercase tracking-wider text-[#8a8f98]">
                  OPERADOR ID
                </p>
              </div>
            </div>

            {/* Submit Certification Form */}
            <div className="border border-[rgba(0,240,255,0.2)] bg-[#0a0a0d] p-4">
              <div className="flex items-center gap-2 mb-4">
                <Send className="w-4 h-4 text-[#00f0ff]" />
                <h3
                  className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#00f0ff]"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  ENVIAR CERTIFICACIÓN
                </h3>
              </div>

              <form onSubmit={handleCertSubmit} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#8a8f98] mb-1">
                    Certificación
                  </label>
                  <select
                    className={inputClasses}
                    value={certForm.certId}
                    onChange={(e) =>
                      setCertForm({ ...certForm, certId: Number(e.target.value) })
                    }
                  >
                    {certList?.map((cert) => (
                      <option key={cert.id} value={cert.id}>
                        {cert.name} — {cert.issuer} (+{cert.pointsAwarded} pts)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#8a8f98] mb-1">
                    URL de Credly
                  </label>
                  <input
                    type="url"
                    className={inputClasses}
                    placeholder="https://www.credly.com/badges/..."
                    value={certForm.credlyUrl}
                    onChange={(e) =>
                      setCertForm({ ...certForm, credlyUrl: e.target.value })
                    }
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitCert.isPending}
                  className="w-full bg-[#00f0ff]/20 border border-[rgba(0,240,255,0.4)] text-[#00f0ff] py-2 text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-[#00f0ff]/30 transition-colors disabled:opacity-50"
                  style={{ fontFamily: "'Orbitron', sans-serif" }}
                >
                  {submitCert.isPending ? "ENVIANDO..." : "ENVIAR PARA VALIDACIÓN"}
                </button>
              </form>

              {certMsg && (
                <div
                  className={`mt-3 p-2 border border-dashed flex items-start gap-2 ${
                    certMsg.type === "error"
                      ? "bg-red-950/30 border-red-600 text-red-400"
                      : "bg-emerald-950/30 border-emerald-600 text-emerald-400"
                  }`}
                >
                  {certMsg.type === "error" ? (
                    <AlertCircle className="w-3 h-3 mt-0.5 shrink-0" />
                  ) : (
                    <CheckCircle className="w-3 h-3 mt-0.5 shrink-0" />
                  )}
                  <span className="text-[11px] font-mono">{certMsg.text}</span>
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div className="border border-[rgba(255,30,39,0.15)] bg-[#0a0a0d] p-4">
              <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-3">
                // RECURSOS
              </h3>
              <div className="space-y-2">
                <a href="#" className="flex items-center gap-2 text-[12px] text-[#8a8f98] hover:text-[#00f0ff] transition-colors">
                  <Wifi className="w-3 h-3" /> Roadmap de Certificaciones
                </a>
                <a href="#" className="flex items-center gap-2 text-[12px] text-[#8a8f98] hover:text-[#00f0ff] transition-colors">
                  <BookOpen className="w-3 h-3" /> Recursos de Aprendizaje
                </a>
                <a href="#" className="flex items-center gap-2 text-[12px] text-[#8a8f98] hover:text-[#00f0ff] transition-colors">
                  <Target className="w-3 h-3" /> Guía de Validación Credly
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
