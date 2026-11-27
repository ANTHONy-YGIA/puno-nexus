import { expect, test, type Browser, type Page } from '@playwright/test';

/**
 * Flujos 3 y 4 — reporte ciudadano → moderación → impacto en la red operativa → resolución.
 * Requiere cuentas reales en variables de entorno (nunca en el repositorio):
 *   E2E_USER_EMAIL, E2E_USER_PASSWORD, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD
 * Usa la conexión e01 (Juliaca – Paucarcolla), puente del grafo: al bloquearla Juliaca → Puno queda inaccesible.
 */
const env = process.env;
const ready = !!(env.E2E_USER_EMAIL && env.E2E_USER_PASSWORD && env.E2E_ADMIN_EMAIL && env.E2E_ADMIN_PASSWORD);
test.skip(!ready, 'Credenciales E2E no configuradas');
test.describe.configure({ mode: 'serial', timeout: 90_000 });

async function login(browser: Browser, email: string, password: string): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('/acceso');
  await page.getByLabel('Correo electrónico').fill(email);
  await page.getByLabel('Contraseña').fill(password);
  await page.getByRole('button', { name: 'Iniciar sesión' }).last().click();
  await expect(page).toHaveURL(/\/reportes/);
  return page;
}

async function routeJuliacaPuno(page: Page) {
  await page.goto('/');
  await page.getByLabel('Origen', { exact: true }).selectOption('juliaca');
  await page.getByLabel('Destino', { exact: true }).selectOption('puno');
}

test('reporte → pendiente sin efecto → validación bloquea → resolución recupera', async ({ browser }) => {
  const marker = `E2E ${Date.now()} bloqueo de prueba automatizada`;

  // Flujo 3: ciudadano crea reporte y persiste tras recarga
  const user = await login(browser, env.E2E_USER_EMAIL!, env.E2E_USER_PASSWORD!);
  await user.goto('/incidentes');
  await user.getByLabel(/Conexión afectada/).selectOption('e01');
  await user.getByLabel(/Descripción/).fill(marker);
  user.once('dialog', (d) => d.accept());
  await user.getByRole('button', { name: 'Enviar reporte' }).click();
  await expect(user.getByText(/Reporte registrado como pendiente/)).toBeVisible();
  await user.goto('/reportes');
  await user.reload();
  const card = user.locator('li', { hasText: marker });
  await expect(card.getByText('Pendiente')).toBeVisible();

  // Flujo 5: un pendiente no afecta la ruta pública
  await routeJuliacaPuno(user);
  await expect(user.getByText('Destino inaccesible')).toHaveCount(0);

  // Flujo 5: el ciudadano no puede moderar
  await user.goto('/admin');
  await expect(user.getByText('Esta sección es exclusiva para administradores')).toBeVisible();

  // Flujo 4: admin valida con impacto bloqueo
  const admin = await login(browser, env.E2E_ADMIN_EMAIL!, env.E2E_ADMIN_PASSWORD!);
  await admin.goto('/admin');
  const row = admin.locator('li', { hasText: 'Juliaca – Paucarcolla' }).filter({ hasText: 'Pendiente' }).first();
  await row.getByRole('button').first().click();
  await expect(admin.getByText(marker)).toBeVisible();
  await admin.getByLabel('Impacto operativo').selectOption('blocked');
  admin.once('dialog', (d) => d.accept());
  await admin.getByRole('button', { name: 'Validar' }).click();
  await expect(admin.getByText(/Reporte validado/)).toBeVisible();

  // El incidente es público y la red operativa cambia en otro cliente
  const visitor = await (await browser.newContext()).newPage();
  await visitor.goto('/incidentes');
  await expect(visitor.getByText(marker)).toBeVisible();
  await routeJuliacaPuno(visitor);
  await expect(visitor.getByText('Destino inaccesible')).toBeVisible();

  // Resolución → recuperación
  await admin.getByRole('combobox', { name: 'Filtrar por estado' }).selectOption('validated');
  const active = admin.locator('li', { hasText: 'Juliaca – Paucarcolla' }).first();
  await active.getByRole('button').first().click();
  admin.once('dialog', (d) => d.accept());
  await admin.getByRole('button', { name: 'Marcar como resuelto' }).click();
  await expect(admin.getByText(/Incidente resuelto/)).toBeVisible();
  await routeJuliacaPuno(visitor);
  await expect(visitor.getByText('Destino inaccesible')).toHaveCount(0);

  await user.goto('/reportes');
  await expect(user.locator('li', { hasText: marker }).getByText('Resuelto')).toBeVisible();
});
