import { lazy, Suspense, type ReactNode } from 'react';
import { BrowserRouter, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { LogIn, RefreshCw, UserRound } from 'lucide-react';
import { AuthProvider, useAuth } from './features/auth/AuthContext';
import { NetworkProvider, useNetwork } from './hooks/useNetwork';
import { MobilityPage } from './features/mobility/MobilityPage';
import { AuthLinkRedirect, AuthPage, ResetPasswordPage } from './features/auth/AuthPage';

const ResiliencePage = lazy(() => import('./features/resilience/ResiliencePage').then((m) => ({ default: m.ResiliencePage })));
const AnalyticsPage = lazy(() => import('./features/analytics/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage })));
const IncidentsPage = lazy(() => import('./features/incidents/IncidentsPage').then((m) => ({ default: m.IncidentsPage })));
const MyReportsPage = lazy(() => import('./features/incidents/MyReportsPage').then((m) => ({ default: m.MyReportsPage })));
const AdminPage = lazy(() => import('./features/admin/AdminPage').then((m) => ({ default: m.AdminPage })));
const ProfilePage = lazy(() => import('./features/profile/ProfilePage').then((m) => ({ default: m.ProfilePage })));

function RequireAuth({ children, admin = false }: { children: ReactNode; admin?: boolean }) {
  const { session, loading, isAdmin, profile } = useAuth();
  const loc = useLocation();
  if (loading || (session && !profile && admin)) return <div className="p-6 text-sm text-muted">Verificando sesión…</div>;
  if (!session) return <Navigate to="/acceso" state={{ from: loc.pathname }} replace />;
  if (admin && !isAdmin)
    return <div className="p-6 text-sm">Esta sección es exclusiva para administradores de la plataforma.</div>;
  return <>{children}</>;
}

const navCls = ({ isActive }: { isActive: boolean }) =>
  `whitespace-nowrap px-2.5 py-1.5 text-sm rounded-sm ${isActive ? 'bg-white/12 text-white' : 'text-white/70 hover:text-white'}`;

function Header() {
  const { session, isAdmin, profile } = useAuth();
  const { source, realtime, lastSync, refresh, incidentsError } = useNetwork();
  return (
    <header className="bg-ink text-white">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2">
        <NavLink to="/" className="flex items-center gap-2" aria-label="Puno Nexus, inicio">
          <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden>
            <circle cx="7" cy="23" r="3.2" fill="#0f9d8e" />
            <circle cx="25" cy="9" r="3.2" fill="#2f8fd0" />
            <circle cx="22" cy="25" r="2.4" fill="#f5c443" />
            <path d="M7 23 L25 9 M7 23 L22 25" stroke="#0f9d8e" strokeWidth="2" />
            <path d="M22 25 L25 9" stroke="#2f8fd0" strokeWidth="2" strokeDasharray="3 3" />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight">Puno Nexus</span>
        </NavLink>
        <nav aria-label="Módulos" className="order-last -mx-1 flex w-full gap-0.5 overflow-x-auto [scrollbar-width:none] md:order-none md:w-auto md:flex-1">
          <NavLink to="/" end className={navCls}>Movilidad</NavLink>
          <NavLink to="/resiliencia" className={navCls}>Resiliencia</NavLink>
          <NavLink to="/territorio" className={navCls}>Inteligencia territorial</NavLink>
          <NavLink to="/incidentes" className={navCls}>Incidentes</NavLink>
          {session && <NavLink to="/reportes" className={navCls}>Mis reportes</NavLink>}
          {isAdmin && <NavLink to="/admin" className={navCls}>Administración</NavLink>}
        </nav>
        <div className="ml-auto flex items-center gap-3 text-xs md:ml-0">
          <button onClick={() => void refresh()} className="hidden items-center gap-1 text-white/70 hover:text-white sm:flex" title="Actualizar incidentes">
            <RefreshCw className="h-3.5 w-3.5" />
            {source === 'local'
              ? 'Respaldo local'
              : incidentsError
                ? 'Sin sincronizar'
                : lastSync
                  ? `Sincronizado ${lastSync.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })} · tiempo real ${realtime}`
                  : 'Sincronizando…'}
          </button>
          {session ? (
            <NavLink to="/perfil" className="flex items-center gap-1.5 rounded-sm border border-white/25 px-2 py-1 hover:bg-white/10">
              <UserRound className="h-3.5 w-3.5" /> {profile?.display_name ?? 'Perfil'}
            </NavLink>
          ) : (
            <NavLink to="/acceso" className="flex items-center gap-1.5 rounded-sm bg-totora px-2.5 py-1 font-semibold hover:bg-totora-d">
              <LogIn className="h-3.5 w-3.5" /> Iniciar sesión
            </NavLink>
          )}
        </div>
      </div>
      <div className="weave" aria-hidden />
      {source === 'local' && (
        <div role="status" className="bg-amber-l px-4 py-1 text-xs text-ink">
          Modo respaldo local: Supabase no está disponible. Rutas y simulador funcionan sobre el dataset local; autenticación, reportes e incidentes están deshabilitados.
        </div>
      )}
    </header>
  );
}

function Shell() {
  return (
    <div className="flex h-full flex-col">
      <Header />
      <AuthLinkRedirect />
      <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        <Suspense fallback={<div className="p-6 text-sm text-muted">Cargando módulo…</div>}>
          <Routes>
            <Route path="/" element={<MobilityPage />} />
            <Route path="/resiliencia" element={<ResiliencePage />} />
            <Route path="/territorio" element={<AnalyticsPage />} />
            <Route path="/incidentes" element={<IncidentsPage />} />
            <Route path="/acceso" element={<AuthPage />} />
            <Route path="/restablecer" element={<ResetPasswordPage />} />
            <Route path="/reportes" element={<RequireAuth><MyReportsPage /></RequireAuth>} />
            <Route path="/perfil" element={<RequireAuth><ProfilePage /></RequireAuth>} />
            <Route path="/admin" element={<RequireAuth admin><AdminPage /></RequireAuth>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="border-t border-line bg-stone px-4 py-1 text-[10px] leading-tight text-muted sm:text-[11px]">
        Modelo regional de movilidad. Los tiempos, tarifas y conexiones pueden ser estimados. Los incidentes dependen de la información reportada y validada en la plataforma.
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NetworkProvider>
          <Shell />
        </NetworkProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
