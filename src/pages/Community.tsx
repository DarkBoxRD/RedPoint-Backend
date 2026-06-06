import { useState } from "react";
import { Link } from "react-router";
import { trpc } from "@/providers/trpc";
import { useAuth } from "@/hooks/useAuth";
import { Eye, EyeOff, Trophy, UserPlus, LogIn, ChevronRight, AlertCircle, CheckCircle } from "lucide-react";
import PulseDot from "@/components/PulseDot";

export default function Community() {
  const { isAuthenticated } = useAuth();
  const [mode, setMode] = useState<"register" | "login">("register");
  const [showPassword, setShowPassword] = useState(false);
  const [msg, setMsg] = useState<{ type: "error" | "success"; text: string } | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    motto: "Apasionado por la ciberseguridad. Aprendo • Colaboro • Comparto.",
    bio1: "",
    bio2: "",
  });

  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const registerMutation = trpc.operator.register.useMutation({
    onSuccess: (data) => {
      localStorage.setItem("rp_operator_token", data.token);
      setMsg({ type: "success", text: "¡Registro exitoso! Redirigiendo..." });
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);
    },
    onError: (err) => {
      setMsg({ type: "error", text: err.message });
    },
  });

  const loginMutation = trpc.operator.login.useMutation({
    onSuccess: (data) => {
      localStorage.setItem("rp_operator_token", data.token);
      setMsg({ type: "success", text: "¡Bienvenido operador! Redirigiendo..." });
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);
    },
    onError: (err) => {
      setMsg({ type: "error", text: err.message });
    },
  });

  const { data: leaderboard } = trpc.operator.leaderboard.useQuery();
  const { data: certList } = trpc.operator.certifications.useQuery();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    registerMutation.mutate(formData);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    loginMutation.mutate(loginData);
  };

  const inputClasses =
    "w-full bg-[#050508] border border-[rgba(255,30,39,0.25)] px-4 py-3 text-[13px] text-white focus:border-[#00f0ff] focus:outline-none focus:shadow-[0_0_0_2px_rgba(0,240,255,0.15)] transition-all font-mono placeholder:text-[#3a3a42]";

  return (
    <div className="bg-[#050508] text-white min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] block mb-3">
            // RED_DE_OPERADORES
          </span>
          <h1
            className="text-[clamp(1.8rem,4vw,3rem)] font-bold text-white uppercase tracking-[0.1em]"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            COMUNIDAD REDPOINT
          </h1>
          <p className="text-[15px] text-[#8a8f98] mt-3 max-w-xl mx-auto">
            Regístrate como operador, valida tus certificaciones y compite en el
            ranking de la comunidad.
          </p>
        </div>

        {isAuthenticated ? (
          <div className="text-center py-12">
            <div className="border border-[rgba(0,240,255,0.3)] bg-[#0a0a0d] p-8 max-w-lg mx-auto">
              <PulseDot color="green" size={12} />
              <h2
                className="text-xl font-bold text-[#00f0ff] uppercase tracking-wider mt-4 mb-2"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                YA ESTÁS AUTENTICADO
              </h2>
              <p className="text-[13px] text-[#8a8f98] mb-6">
                Accede a tu panel de operador para gestionar tu perfil y
                certificaciones.
              </p>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 bg-[#ff1e27] text-white px-8 py-3 text-[12px] font-bold uppercase tracking-[0.15em] hover:bg-[#ff1e27]/80 transition-colors"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                IR AL PANEL
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* ── FORM COLUMN ── */}
            <div className="lg:col-span-5">
              {/* Mode toggle */}
              <div className="flex mb-6 border border-[rgba(255,30,39,0.2)]">
                <button
                  onClick={() => { setMode("register"); setMsg(null); }}
                  className={`flex-1 py-3 text-[11px] font-mono uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-colors ${
                    mode === "register"
                      ? "bg-[#ff1e27]/20 text-[#ff1e27]"
                      : "text-[#8a8f98] hover:text-white"
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  REGISTRARSE
                </button>
                <button
                  onClick={() => { setMode("login"); setMsg(null); }}
                  className={`flex-1 py-3 text-[11px] font-mono uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-colors ${
                    mode === "login"
                      ? "bg-[#00f0ff]/20 text-[#00f0ff]"
                      : "text-[#8a8f98] hover:text-white"
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  INICIAR SESIÓN
                </button>
              </div>

              {mode === "register" ? (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-1">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      className={inputClasses}
                      placeholder="Ej. Randy Bautista"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-1">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      className={inputClasses}
                      placeholder="operador@redpoint.rd"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-1">
                      Contraseña
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        className={inputClasses + " pr-10"}
                        placeholder="Mínimo 8 caracteres"
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        required
                        minLength={8}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a8f98] hover:text-white"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-1">
                      Lema Personal
                    </label>
                    <input
                      type="text"
                      className={inputClasses}
                      value={formData.motto}
                      onChange={(e) =>
                        setFormData({ ...formData, motto: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-1">
                      Trayectoria Técnica
                    </label>
                    <textarea
                      className={inputClasses + " resize-none"}
                      rows={3}
                      placeholder="Describe tu experiencia y enfoque técnico..."
                      value={formData.bio1}
                      onChange={(e) =>
                        setFormData({ ...formData, bio1: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-1">
                      Motivación y Enfoque
                    </label>
                    <textarea
                      className={inputClasses + " resize-none"}
                      rows={3}
                      placeholder="¿Qué te motiva en ciberseguridad?"
                      value={formData.bio2}
                      onChange={(e) =>
                        setFormData({ ...formData, bio2: e.target.value })
                      }
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={registerMutation.isPending}
                    className="w-full bg-[#ff1e27] text-white py-3 text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-[#ff1e27]/80 transition-colors disabled:opacity-50"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    {registerMutation.isPending
                      ? "PROCESANDO..."
                      : "CREAR PERFIL OPERATIVO"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-1">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      className={inputClasses}
                      placeholder="operador@redpoint.rd"
                      value={loginData.email}
                      onChange={(e) =>
                        setLoginData({ ...loginData, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-1">
                      Contraseña
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        className={inputClasses + " pr-10"}
                        placeholder="••••••••"
                        value={loginData.password}
                        onChange={(e) =>
                          setLoginData({ ...loginData, password: e.target.value })
                        }
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a8f98] hover:text-white"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loginMutation.isPending}
                    className="w-full bg-[#00f0ff]/20 border border-[rgba(0,240,255,0.4)] text-[#00f0ff] py-3 text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-[#00f0ff]/30 transition-colors disabled:opacity-50"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    {loginMutation.isPending
                      ? "AUTENTICANDO..."
                      : "ACCEDER AL SISTEMA"}
                  </button>
                </form>
              )}

              {/* Message */}
              {msg && (
                <div
                  className={`mt-4 p-3 border border-dashed flex items-start gap-2 ${
                    msg.type === "error"
                      ? "bg-red-950/30 border-red-600 text-red-400"
                      : "bg-emerald-950/30 border-emerald-600 text-emerald-400"
                  }`}
                >
                  {msg.type === "error" ? (
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  ) : (
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  )}
                  <span className="text-[12px] font-mono">{msg.text}</span>
                </div>
              )}

              {/* Available Certifications */}
              {certList && certList.length > 0 && (
                <div className="mt-8 border border-[rgba(255,30,39,0.15)] p-4">
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00f0ff] mb-3">
                    // CERTIFICACIONES_VALIDAS
                  </h3>
                  <div className="space-y-2">
                    {certList.map((cert) => (
                      <div
                        key={cert.id}
                        className="flex justify-between items-center text-[11px] font-mono"
                      >
                        <span className="text-[#8a8f98]">
                          {cert.name}{" "}
                          <span className="text-[#3a3a42]">
                            ({cert.issuer})
                          </span>
                        </span>
                        <span className="text-[#ff1e27]">
                          +{cert.pointsAwarded} pts
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ── LEADERBOARD COLUMN ── */}
            <div className="lg:col-span-7">
              <div className="border border-[rgba(255,30,39,0.2)] bg-[#0a0a0d]">
                {/* Header */}
                <div className="p-4 border-b border-[rgba(255,30,39,0.15)] flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[#ff1e27]" />
                  <h2
                    className="text-[14px] font-bold uppercase tracking-[0.1em] text-white"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    TOP 10 OPERADORES
                  </h2>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[rgba(255,30,39,0.1)]">
                        <th className="text-left p-3 text-[10px] font-mono uppercase tracking-[0.15em] text-[#00f0ff]">
                          RANK
                        </th>
                        <th className="text-left p-3 text-[10px] font-mono uppercase tracking-[0.15em] text-[#00f0ff]">
                          OPERADOR
                        </th>
                        <th className="text-right p-3 text-[10px] font-mono uppercase tracking-[0.15em] text-[#00f0ff]">
                          PUNTOS
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {leaderboard && leaderboard.length > 0 ? (
                        leaderboard.map((op, idx) => (
                          <tr
                            key={op.id}
                            className={`border-b border-[rgba(255,30,39,0.05)] hover:bg-[rgba(255,30,39,0.05)] transition-colors ${
                              idx < 3 ? "border-l-2" : ""
                            }`}
                            style={{
                              borderLeftColor:
                                idx === 0
                                  ? "#ffd700"
                                  : idx === 1
                                  ? "#c0c0c0"
                                  : idx === 2
                                  ? "#cd7f32"
                                  : "transparent",
                            }}
                          >
                            <td className="p-3">
                              <span
                                className="text-[16px] font-bold text-[#8a8f98]"
                                style={{ fontFamily: "'Orbitron', sans-serif" }}
                              >
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                            </td>
                            <td className="p-3">
                              <div className="flex items-center gap-3">
                                <img
                                  src={op.avatarUrl || "/assets/logo-transparent.png"}
                                  alt={op.fullName}
                                  className="w-8 h-8 rounded-full border border-[rgba(255,30,39,0.3)]"
                                />
                                <div>
                                  <p className="text-[13px] font-bold text-white">
                                    {op.fullName}
                                  </p>
                                  <p className="text-[10px] text-[#8a8f98] font-mono truncate max-w-[200px]">
                                    {op.motto}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="p-3 text-right">
                              <span
                                className="text-[16px] font-bold text-[#ff1e27]"
                                style={{ fontFamily: "'Orbitron', sans-serif" }}
                              >
                                {op.rankingPoints}
                              </span>
                              <span className="text-[10px] text-[#8a8f98] ml-1">
                                PTS
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={3} className="p-8 text-center">
                            <p className="text-[12px] text-[#8a8f98] font-mono">
                              No hay operadores registrados aún.
                              <br />
                              ¡Sé el primero en unirte!
                            </p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Info panel */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="border border-[rgba(255,30,39,0.15)] p-4 bg-[#0a0a0d]">
                  <div className="text-2xl font-bold text-[#ff1e27]" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    150+
                  </div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#8a8f98] mt-1">
                    Operadores Activos
                  </p>
                </div>
                <div className="border border-[rgba(0,240,255,0.15)] p-4 bg-[#0a0a0d]">
                  <div className="text-2xl font-bold text-[#00f0ff]" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    5
                  </div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#8a8f98] mt-1">
                    Certificaciones Válidas
                  </p>
                </div>
                <div className="border border-[rgba(218,255,222,0.15)] p-4 bg-[#0a0a0d]">
                  <div className="text-2xl font-bold text-[#daffde]" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    1250
                  </div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#8a8f98] mt-1">
                    Puntos Máximos
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
