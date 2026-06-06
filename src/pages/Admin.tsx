import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import {
  Shield, Users, Award,
  AlertTriangle, BarChart3
} from "lucide-react";

export default function Admin() {
  const { isAuthenticated, isAdmin, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !isAdmin)) {
      navigate("/");
    }
  }, [isLoading, isAuthenticated, isAdmin, navigate]);

  const { data: leaderboard } = trpc.operator.leaderboard.useQuery(undefined, {
    enabled: isAdmin,
  });

  const { data: allCerts } = trpc.operator.certifications.useQuery(undefined, {
    enabled: isAdmin,
  });

  // For admin, we'd need a dedicated endpoint. Using a workaround for now
  // In a real app, this would be an adminQuery endpoint

  if (isLoading) {
    return (
      <div className="bg-[#050508] text-white min-h-screen pt-20 flex items-center justify-center">
        <div className="text-[#00f0ff] font-mono text-sm animate-pulse">
          CARGANDO PANEL ADMIN...
        </div>
      </div>
    );
  }

  if (!isAdmin) return null;

  const totalOperators = leaderboard?.length || 0;
  const totalPoints = leaderboard?.reduce((sum, op) => sum + op.rankingPoints, 0) || 0;

  return (
    <div className="bg-[#050508] text-white min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Shield className="w-6 h-6 text-[#ff1e27]" />
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#ff1e27] block">
              // PANEL_ADMINISTRATIVO
            </span>
            <h1
              className="text-xl font-bold uppercase tracking-[0.1em]"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              GESTIÓN REDPOINT
            </h1>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="border border-[rgba(255,30,39,0.25)] bg-[#0a0a0d] p-4">
            <Users className="w-5 h-5 text-[#ff1e27] mb-2" />
            <div className="text-2xl font-bold text-white" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              {totalOperators}
            </div>
            <p className="text-[9px] font-mono uppercase tracking-wider text-[#8a8f98]">
              Operadores Registrados
            </p>
          </div>
          <div className="border border-[rgba(0,240,255,0.25)] bg-[#0a0a0d] p-4">
            <BarChart3 className="w-5 h-5 text-[#00f0ff] mb-2" />
            <div className="text-2xl font-bold text-[#00f0ff]" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              {totalPoints}
            </div>
            <p className="text-[9px] font-mono uppercase tracking-wider text-[#8a8f98]">
              Puntos Totales
            </p>
          </div>
          <div className="border border-[rgba(218,255,222,0.25)] bg-[#0a0a0d] p-4">
            <Award className="w-5 h-5 text-[#daffde] mb-2" />
            <div className="text-2xl font-bold text-[#daffde]" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              {allCerts?.length || 0}
            </div>
            <p className="text-[9px] font-mono uppercase tracking-wider text-[#8a8f98]">
              Tipos de Certificación
            </p>
          </div>
          <div className="border border-[rgba(255,30,39,0.25)] bg-[#0a0a0d] p-4">
            <AlertTriangle className="w-5 h-5 text-yellow-500 mb-2" />
            <div className="text-2xl font-bold text-yellow-500" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              --
            </div>
            <p className="text-[9px] font-mono uppercase tracking-wider text-[#8a8f98]">
              Pendientes de Revisión
            </p>
          </div>
        </div>

        {/* Operators Table */}
        <div className="border border-[rgba(255,30,39,0.2)] bg-[#0a0a0d]">
          <div className="p-4 border-b border-[rgba(255,30,39,0.15)] flex items-center gap-2">
            <Users className="w-4 h-4 text-[#ff1e27]" />
            <h2
              className="text-[13px] font-bold uppercase tracking-[0.1em]"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              OPERADORES REGISTRADOS
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[rgba(255,30,39,0.1)]">
                  <th className="text-left p-3 text-[10px] font-mono uppercase tracking-[0.15em] text-[#00f0ff]">
                    ID
                  </th>
                  <th className="text-left p-3 text-[10px] font-mono uppercase tracking-[0.15em] text-[#00f0ff]">
                    NOMBRE
                  </th>
                  <th className="text-left p-3 text-[10px] font-mono uppercase tracking-[0.15em] text-[#00f0ff]">
                    EMAIL
                  </th>
                  <th className="text-right p-3 text-[10px] font-mono uppercase tracking-[0.15em] text-[#00f0ff]">
                    PUNTOS
                  </th>
                  <th className="text-center p-3 text-[10px] font-mono uppercase tracking-[0.15em] text-[#00f0ff]">
                    ROL
                  </th>
                </tr>
              </thead>
              <tbody>
                {leaderboard && leaderboard.length > 0 ? (
                  leaderboard.map((op) => (
                    <tr
                      key={op.id}
                      className="border-b border-[rgba(255,30,39,0.05)] hover:bg-[rgba(255,30,39,0.05)] transition-colors"
                    >
                      <td className="p-3 text-[12px] font-mono text-[#8a8f98]">
                        {String(op.id).padStart(3, "0")}
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <img
                            src={op.avatarUrl || "/assets/logo-transparent.png"}
                            alt={op.fullName}
                            className="w-6 h-6 rounded-full border border-[rgba(255,30,39,0.3)]"
                          />
                          <span className="text-[12px] font-bold text-white">
                            {op.fullName}
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-[11px] font-mono text-[#8a8f98]">
                        {op.email || "N/A"}
                      </td>
                      <td className="p-3 text-right">
                        <span
                          className="text-[13px] font-bold text-[#ff1e27]"
                          style={{ fontFamily: "'Orbitron', sans-serif" }}
                        >
                          {op.rankingPoints}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#daffde] bg-[#daffde]/10 px-2 py-1 border border-[rgba(218,255,222,0.2)]">
                          {op.role || "operador"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-[#8a8f98] font-mono text-[12px]">
                      No hay operadores registrados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cert Catalog */}
        <div className="mt-8 border border-[rgba(0,240,255,0.2)] bg-[#0a0a0d]">
          <div className="p-4 border-b border-[rgba(0,240,255,0.15)] flex items-center gap-2">
            <Award className="w-4 h-4 text-[#00f0ff]" />
            <h2
              className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#00f0ff]"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              CATÁLOGO DE CERTIFICACIONES
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[rgba(0,240,255,0.1)]">
                  <th className="text-left p-3 text-[10px] font-mono uppercase tracking-[0.15em] text-[#00f0ff]">
                    NOMBRE
                  </th>
                  <th className="text-left p-3 text-[10px] font-mono uppercase tracking-[0.15em] text-[#00f0ff]">
                    EMISOR
                  </th>
                  <th className="text-right p-3 text-[10px] font-mono uppercase tracking-[0.15em] text-[#00f0ff]">
                    PUNTOS
                  </th>
                </tr>
              </thead>
              <tbody>
                {allCerts?.map((cert) => (
                  <tr
                    key={cert.id}
                    className="border-b border-[rgba(0,240,255,0.05)] hover:bg-[rgba(0,240,255,0.05)] transition-colors"
                  >
                    <td className="p-3 text-[12px] font-bold text-white">
                      {cert.name}
                    </td>
                    <td className="p-3 text-[11px] font-mono text-[#8a8f98]">
                      {cert.issuer}
                    </td>
                    <td className="p-3 text-right">
                      <span
                        className="text-[13px] font-bold text-[#ff1e27]"
                        style={{ fontFamily: "'Orbitron', sans-serif" }}
                      >
                        +{cert.pointsAwarded}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
