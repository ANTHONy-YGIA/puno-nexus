import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Notice } from '../../components/ui';

export function AuthPage() {
  const { session, signIn, signUp, available } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const from = (loc.state as { from?: string } | null)?.from ?? '/reportes';
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (session) return <Navigate to={from} replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Introduce un correo electrónico válido.');
    if (password.length < 8) return setError('La contraseña debe tener al menos 8 caracteres.');
    if (mode === 'register' && (name.trim().length < 2 || name.trim().length > 60)) return setError('El nombre visible debe tener entre 2 y 60 caracteres.');
    setBusy(true);
    try {
      if (mode === 'login') {
        await signIn(email.trim(), password);
        nav(from, { replace: true });
      } else {
        const r = await signUp(email.trim(), password, name.trim());
        if (r === 'confirm') setInfo('Cuenta creada. Revisa tu correo y confirma la dirección para poder iniciar sesión.');
        else nav(from, { replace: true });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo completar la operación.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-sm px-4 py-10">
      <h1 className="font-display text-2xl font-semibold text-ink">{mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}</h1>
      <p className="mt-1 text-sm text-muted">Necesitas una cuenta para reportar incidentes y seguir su revisión.</p>
      {!available && <Notice tone="warn">Modo respaldo local: la autenticación no está disponible.</Notice>}
      <form onSubmit={submit} className="mt-6 space-y-3" noValidate>
        {mode === 'register' && (
          <label className="block text-sm">
            <span className="mb-1 block text-xs font-medium text-muted">Nombre visible</span>
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="nickname" required className="w-full rounded border border-line bg-white px-2.5 py-2" />
          </label>
        )}
        <label className="block text-sm">
          <span className="mb-1 block text-xs font-medium text-muted">Correo electrónico</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required className="w-full rounded border border-line bg-white px-2.5 py-2" />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-xs font-medium text-muted">Contraseña</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={8} required className="w-full rounded border border-line bg-white px-2.5 py-2" />
        </label>
        {error && <Notice tone="bad">{error}</Notice>}
        {info && <Notice tone="good">{info}</Notice>}
        <button disabled={busy || !available} className="w-full rounded bg-ink px-3 py-2 text-sm font-semibold text-white disabled:opacity-50">
          {busy ? 'Procesando…' : mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
        </button>
      </form>
      <button className="mt-4 text-sm text-totora-d underline underline-offset-2" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(null); setInfo(null); }}>
        {mode === 'login' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
      </button>
    </div>
  );
}
