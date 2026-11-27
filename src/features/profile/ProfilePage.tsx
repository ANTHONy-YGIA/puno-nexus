import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../auth/AuthContext';
import { Notice } from '../../components/ui';
import { formatDate } from '../../lib/format';

export function ProfilePage() {
  const { session, profile, reloadProfile, signOut } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState(profile?.display_name ?? '');
  const [msg, setMsg] = useState<{ tone: 'good' | 'bad'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const n = name.trim();
    if (n.length < 2 || n.length > 60) return setMsg({ tone: 'bad', text: 'El nombre visible debe tener entre 2 y 60 caracteres.' });
    setBusy(true);
    const { error } = await supabase!.from('profiles').update({ display_name: n }).eq('id', session!.user.id);
    setBusy(false);
    if (error) return setMsg({ tone: 'bad', text: error.message });
    await reloadProfile();
    setMsg({ tone: 'good', text: 'Nombre actualizado.' });
  };

  return (
    <div className="mx-auto w-full max-w-md px-4 py-8">
      <h1 className="font-display text-2xl font-semibold text-ink">Perfil</h1>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        <dt className="text-muted">Correo</dt>
        <dd>{session?.user.email}</dd>
        <dt className="text-muted">Rol</dt>
        <dd>{profile?.role === 'admin' ? 'Administrador' : 'Usuario registrado'}</dd>
        <dt className="text-muted">Registro</dt>
        <dd>{profile ? formatDate(profile.created_at) : '—'}</dd>
      </dl>
      <form onSubmit={save} className="mt-6 space-y-2">
        <label className="block text-sm">
          <span className="mb-1 block text-xs font-medium text-muted">Nombre visible</span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} className="w-full rounded border border-line bg-white px-2.5 py-2" />
        </label>
        {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}
        <button disabled={busy} className="rounded bg-ink px-3 py-2 text-sm font-semibold text-white disabled:opacity-50">Guardar cambios</button>
      </form>
      <button
        onClick={async () => {
          await signOut();
          nav('/');
        }}
        className="mt-8 rounded border border-line bg-white px-3 py-2 text-sm"
      >
        Cerrar sesión
      </button>
    </div>
  );
}
