import { useId, useRef, useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from './AuthContext';
import { Notice } from '../../components/ui';

/** Si el enlace de confirmación vuelve con un error al inicio, lo lleva a /acceso para explicarlo. */
export function AuthLinkRedirect() {
  const loc = useLocation();
  if (loc.pathname !== '/acceso' && /error_code=/.test(loc.hash)) return <Navigate to={`/acceso${loc.hash}`} replace />;
  return null;
}

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export function PasswordField({ label, value, onChange, autoComplete }: { label: string; value: string; onChange: (v: string) => void; autoComplete: string }) {
  const id = useId();
  const [show, setShow] = useState(false);
  return (
    <div className="text-sm">
      <label htmlFor={id} className="mb-1 block text-xs font-medium text-muted">{label}</label>
      <div className="flex rounded border border-line bg-white focus-within:outline-2 focus-within:outline-totora">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          minLength={8}
          required
          className="min-w-0 flex-1 rounded-l bg-transparent px-2.5 py-2 outline-none"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          aria-pressed={show}
          className="px-2.5 text-muted hover:text-ink"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

/** Ejecuta una acción asíncrona impidiendo envíos duplicados (ref síncrona + estado visual). */
function useSingleFlight() {
  const inFlight = useRef(false);
  const [busy, setBusy] = useState(false);
  const run = async (fn: () => Promise<void>) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    try {
      await fn();
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };
  return { busy, run };
}

type Mode = 'login' | 'register' | 'forgot';

export function AuthPage() {
  const { session, signIn, signUp, available, resendConfirmation, requestPasswordReset } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const from = (loc.state as { from?: string } | null)?.from ?? '/reportes';
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [canResend, setCanResend] = useState(false);
  const { busy, run } = useSingleFlight();
  // Errores devueltos por el enlace de confirmación (p. ej. otp_expired si el enlace ya se usó)
  const [linkError] = useState<string | null>(() => {
    const p = new URLSearchParams(window.location.hash.slice(1) || window.location.search);
    const code = p.get('error_code');
    if (!code) return null;
    return code === 'otp_expired'
      ? 'El enlace ya se usó o caducó. Si tu cuenta ya se confirmó, inicia sesión; si no, solicita un nuevo enlace.'
      : `No se pudo completar la operación del enlace (${code}).`;
  });

  if (session) return <Navigate to={from} replace />;

  const switchMode = (m: Mode) => {
    setMode(m);
    setError(null);
    setInfo(null);
    setCanResend(false);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setInfo(null);
    if (!EMAIL_RE.test(email.trim())) return setError('Introduce un correo electrónico válido.');
    if (mode !== 'forgot' && password.length < 8) return setError('La contraseña debe tener al menos 8 caracteres.');
    if (mode === 'register' && (name.trim().length < 2 || name.trim().length > 60)) return setError('El nombre visible debe tener entre 2 y 60 caracteres.');
    void run(async () => {
      try {
        if (mode === 'login') {
          await signIn(email.trim(), password);
          nav(from, { replace: true });
        } else if (mode === 'register') {
          const r = await signUp(email.trim(), password, name.trim());
          if (r === 'confirm') {
            setInfo('Cuenta creada. Revisa tu correo y abre el enlace de confirmación una sola vez; después inicia sesión aquí.');
            setCanResend(true);
          } else nav(from, { replace: true });
        } else {
          await requestPasswordReset(email.trim());
          setInfo('Si existe una cuenta con ese correo, recibirás un enlace para crear una nueva contraseña.');
        }
      } catch (err) {
        const m = err instanceof Error ? err.message : 'No se pudo completar la operación.';
        if (m === 'EMAIL_NOT_CONFIRMED') {
          setError('Tu correo aún no está confirmado. Abre el enlace que te enviamos o solicita uno nuevo.');
          setCanResend(true);
        } else setError(m);
      }
    });
  };

  const resend = () => {
    if (!EMAIL_RE.test(email.trim())) return setError('Escribe tu correo para reenviar la confirmación.');
    void run(async () => {
      try {
        await resendConfirmation(email.trim());
        setError(null);
        setInfo('Te enviamos un nuevo enlace de confirmación.');
      } catch (e) {
        setError(e instanceof Error ? e.message : 'No se pudo reenviar el correo.');
      }
    });
  };

  const title = mode === 'login' ? 'Iniciar sesión' : mode === 'register' ? 'Crear cuenta' : 'Recuperar contraseña';
  const action = mode === 'login' ? 'Iniciar sesión' : mode === 'register' ? 'Crear cuenta' : 'Enviar enlace de recuperación';

  return (
    <div className="mx-auto w-full max-w-sm px-4 py-10">
      <h1 className="font-display text-2xl font-semibold text-ink">{title}</h1>
      <p className="mt-1 text-sm text-muted">
        {mode === 'forgot' ? 'Te enviaremos un enlace para crear una nueva contraseña.' : 'Necesitas una cuenta para reportar incidentes y seguir su revisión.'}
      </p>
      {!available && <Notice tone="warn">Modo respaldo local: la autenticación no está disponible.</Notice>}
      <form onSubmit={submit} className="mt-6 space-y-3" noValidate aria-busy={busy}>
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
        {mode !== 'forgot' && (
          <PasswordField label="Contraseña" value={password} onChange={setPassword} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
        )}
        {mode === 'login' && (
          <button type="button" className="text-xs text-totora-d underline underline-offset-2" onClick={() => switchMode('forgot')}>
            ¿Olvidaste tu contraseña?
          </button>
        )}
        {linkError && <Notice tone="warn">{linkError}</Notice>}
        {error && <Notice tone="bad">{error}</Notice>}
        {info && <Notice tone="good">{info}</Notice>}
        {canResend && (
          <button type="button" disabled={busy} className="text-sm text-totora-d underline underline-offset-2 disabled:opacity-50" onClick={resend}>
            Reenviar correo de confirmación
          </button>
        )}
        <button type="submit" disabled={busy || !available} className="w-full rounded bg-ink px-3 py-2 text-sm font-semibold text-white disabled:opacity-50">
          {busy ? 'Procesando…' : action}
        </button>
      </form>
      <button className="mt-4 text-sm text-totora-d underline underline-offset-2" onClick={() => switchMode(mode === 'register' ? 'login' : mode === 'login' ? 'register' : 'login')}>
        {mode === 'login' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
      </button>
    </div>
  );
}

/** Destino del enlace de recuperación: Supabase establece una sesión temporal y aquí se fija la nueva contraseña. */
export function ResetPasswordPage() {
  const { session, loading, updatePassword } = useAuth();
  const nav = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const { busy, run } = useSingleFlight();

  if (loading) return <div className="p-6 text-sm text-muted">Verificando enlace…</div>;
  if (!session && !done)
    return (
      <div className="mx-auto max-w-sm px-4 py-10">
        <Notice tone="warn">El enlace de recuperación no es válido o ya caducó. Solicita uno nuevo desde «¿Olvidaste tu contraseña?».</Notice>
      </div>
    );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    if (password.length < 8) return setError('La contraseña debe tener al menos 8 caracteres.');
    if (password !== confirm) return setError('Las contraseñas no coinciden.');
    void run(async () => {
      try {
        await updatePassword(password);
        setDone(true);
        setTimeout(() => nav('/reportes', { replace: true }), 1200);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'No se pudo actualizar la contraseña.');
      }
    });
  };

  return (
    <div className="mx-auto w-full max-w-sm px-4 py-10">
      <h1 className="font-display text-2xl font-semibold text-ink">Nueva contraseña</h1>
      <form onSubmit={submit} className="mt-6 space-y-3" noValidate aria-busy={busy}>
        <PasswordField label="Nueva contraseña" value={password} onChange={setPassword} autoComplete="new-password" />
        <PasswordField label="Repite la contraseña" value={confirm} onChange={setConfirm} autoComplete="new-password" />
        {error && <Notice tone="bad">{error}</Notice>}
        {done && <Notice tone="good">Contraseña actualizada.</Notice>}
        <button type="submit" disabled={busy || done} className="w-full rounded bg-ink px-3 py-2 text-sm font-semibold text-white disabled:opacity-50">
          {busy ? 'Guardando…' : 'Guardar contraseña'}
        </button>
      </form>
    </div>
  );
}
