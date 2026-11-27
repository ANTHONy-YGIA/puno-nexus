/** Traduce los mensajes de Supabase Auth al español (incluye límites de envío de correo). */
export function translateAuthError(message: string, status?: number): string {
  const m = message.toLowerCase();
  if (m.includes('email rate limit exceeded') || m.includes('over_email_send_rate_limit'))
    return 'Se alcanzó el límite de envío de correos del servicio. Espera unos minutos antes de volver a intentarlo.';
  if (m.includes('for security purposes, you can only request this after'))
    return 'Por seguridad, espera unos segundos antes de solicitar otro correo.';
  if (status === 429 || m.includes('rate limit') || m.includes('too many requests'))
    return 'Demasiados intentos. Espera unos minutos y vuelve a intentarlo.';
  if (m.includes('invalid login credentials')) return 'Correo o contraseña incorrectos.';
  if (m.includes('email not confirmed')) return 'EMAIL_NOT_CONFIRMED';
  if (m.includes('user already registered') || m.includes('already been registered')) return 'Ya existe una cuenta con este correo. Inicia sesión o recupera tu contraseña.';
  if (m.includes('password should be at least')) return 'La contraseña es demasiado corta (mínimo 8 caracteres).';
  if (m.includes('weak password') || m.includes('password is known to be weak')) return 'La contraseña es demasiado débil. Usa una más larga y difícil de adivinar.';
  if (m.includes('new password should be different')) return 'La nueva contraseña debe ser distinta de la anterior.';
  if (m.includes('unable to validate email address') || m.includes('invalid format')) return 'El correo electrónico no tiene un formato válido.';
  if (m.includes('signups not allowed') || m.includes('signup is disabled')) return 'El registro de nuevas cuentas está deshabilitado.';
  if (m.includes('auth session missing') || m.includes('session_not_found')) return 'El enlace caducó o ya se usó. Solicita uno nuevo.';
  if (m.includes('failed to fetch') || m.includes('network')) return 'No hay conexión con el servidor. Revisa tu conexión e inténtalo de nuevo.';
  return 'No se pudo completar la operación. Inténtalo de nuevo en unos minutos.';
}
