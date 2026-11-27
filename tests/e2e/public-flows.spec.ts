import { expect, test } from '@playwright/test';

// Flujos públicos (sin credenciales) contra BASE_URL (por defecto, producción).

test('Flujo 1 — movilidad pública multimodal Juliaca → Taquile', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Planificar viaje' })).toBeVisible();
  await page.getByLabel('Origen', { exact: true }).selectOption('juliaca');
  await page.getByLabel('Destino', { exact: true }).selectOption('taquile');
  await expect(page.getByText('Comparación tiempo vs. costo')).toBeVisible();
  // ruta por tiempo: terrestre + lacustre + peatonal
  await expect(page.getByLabel('Lacustre').first()).toBeVisible();
  await expect(page.getByLabel('Peatonal').first()).toBeVisible();
  await expect(page.getByText('Más rápido')).toBeVisible();
  await expect(page.getByText('Más económico')).toBeVisible();
  await page.getByText('Menor costo', { exact: true }).click();
  await expect(page.getByText('S/ 30.00').first()).toBeVisible();
});

test('Flujo 2 — resiliencia: bloqueo, recálculo, desconexión y reinicio', async ({ page }) => {
  await page.goto('/resiliencia');
  await page.getByRole('button', { name: /Corte del acceso norte/ }).click();
  await expect(page.getByText('Modo simulación')).toBeVisible();
  await expect(page.getByText('La ruta óptima cambió en el escenario.')).toBeVisible();
  await page.getByRole('button', { name: /Aislamiento del corredor sur/ }).click();
  await expect(page.getByText(/Sin conexión: el destino queda inaccesible/)).toBeVisible();
  await expect(page.getByText(/Pierden conectividad con Puno \(7\)/)).toBeVisible();
  await page.getByRole('button', { name: 'Reiniciar escenario' }).click();
  await expect(page.getByText('Sin modificaciones')).toBeVisible();
});

test('Flujo 5 — separación: la simulación no altera la red pública y las rutas privadas exigen sesión', async ({ page }) => {
  await page.goto('/resiliencia');
  await page.getByRole('button', { name: /Aislamiento del corredor sur/ }).click();
  await page.getByRole('link', { name: 'Movilidad' }).click();
  await page.getByLabel('Origen', { exact: true }).selectOption('puno');
  await page.getByLabel('Destino', { exact: true }).selectOption('desaguadero');
  await expect(page.getByText('Destino inaccesible')).toHaveCount(0);
  await expect(page.getByText('2 h 45 min').first()).toBeVisible();
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/acceso/);
  await page.goto('/reportes');
  await expect(page).toHaveURL(/\/acceso/);
});

test('Flujo 6 — inteligencia territorial y responsive móvil sin desbordamiento', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/territorio');
  await expect(page.getByRole('heading', { name: 'Inteligencia territorial' })).toBeVisible();
  await expect(page.getByText('Conexiones críticas (puentes)')).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});
