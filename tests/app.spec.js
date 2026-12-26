import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Visão geral' })).toBeVisible()
})

const nav = (page, name) => page.locator('.sidebar nav').getByRole('button', { name })

test('dashboard mostra KPIs, corpo 3D e treino do dia', async ({ page }) => {
  await expect(page.getByText('Treinos na semana')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Volume de treino' })).toBeVisible()
  await expect(page.getByText('Peso atual')).toBeVisible()
  await expect(page.getByText('Recuperação média')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Mapa muscular 3D' })).toBeVisible()
  await expect(page.getByRole('img', { name: 'Modelo 3D dos músculos' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Treino do dia' })).toBeVisible()
})

test('criar treino: busca, adiciona e salva', async ({ page }) => {
  await nav(page, 'Criar treino').click()
  await expect(page.getByRole('heading', { name: 'Seu treino' })).toBeVisible()
  await page.getByPlaceholder('Buscar exercício, músculo ou equipamento…').fill('supino')
  await expect(page.getByText('Supino reto com barra').first()).toBeVisible()
  await page.getByRole('button', { name: /Adicionar Supino reto com barra/ }).first().click()
  await page.getByPlaceholder('Ex.: Treino A — Empurrar').fill('Empurrar teste')
  await page.locator('.draft-card').getByRole('button', { name: 'Salvar treino' }).click()
  await expect(page.getByText('Treino salvo! Ele já está disponível em Treino do dia.')).toBeVisible()
})

test('dieta registra calorias e mostra saldo', async ({ page }) => {
  await nav(page, 'Dieta & calorias').click()
  await expect(page.getByRole('heading', { name: 'Quantas calorias você ingeriu?' })).toBeVisible()
  await page.getByPlaceholder('Ex.: 2350').fill('2500')
  await page.getByRole('button', { name: 'Salvar calorias' }).click()
  await expect(page.getByText('Calorias salvas')).toBeVisible()
})

test('metas mostra meta de peso e recordes', async ({ page }) => {
  await nav(page, 'Metas & PRs').click()
  await expect(page.getByRole('heading', { name: 'Meta de peso' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Recordes pessoais' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Histórico de PRs' })).toBeVisible()
})

test('histórico começa vazio e registra treino concluído com kcal', async ({ page }) => {
  await nav(page, 'Histórico').click()
  await expect(page.getByText('Nenhum treino ainda')).toBeVisible()
  await nav(page, 'Treino do dia').click()
  await page.locator('.session-banner').getByRole('button', { name: 'Iniciar' }).click()
  await page.getByRole('button', { name: 'Marcar todas' }).click()
  await page.getByRole('button', { name: 'Concluir treino' }).click()
  await nav(page, 'Histórico').click()
  await expect(page.getByRole('heading', { name: 'Peito, ombros & tríceps' }).first()).toBeVisible()
  await expect(page.getByText('kcal estimadas').first()).toBeVisible()
  await expect(page.getByText('Resumo por dia')).toBeVisible()
})

test('treino do dia permite marcar séries e concluir parcial', async ({ page }) => {
  await nav(page, 'Treino do dia').click()
  await expect(page.getByRole('heading', { name: 'Peito, ombros & tríceps' })).toBeVisible()
  const setBtn = page.getByRole('button', { name: 'Concluir série 1-1' })
  await page.locator('.workout-exercise-header').first().click()
  if (!(await setBtn.isVisible())) await page.locator('.workout-exercise-header').first().click()
  await setBtn.click()
  await expect(page.getByRole('button', { name: 'Concluir treino' })).toBeEnabled()
})

test('perfil abre modal e salva nome', async ({ page }) => {
  await page.getByRole('button', { name: 'Editar perfil' }).click()
  await expect(page.getByText('Estas informações personalizam')).toBeVisible()
  await page.getByLabel('Como podemos te chamar?').fill('Carlos')
  await page.getByRole('button', { name: 'Salvar perfil' }).click()
  await expect(page.getByText('Perfil atualizado')).toBeVisible()
})

test('seletor masculino/feminino muda o modelo', async ({ page }) => {
  await page.getByRole('button', { name: 'Feminino', exact: true }).click({ force: true })
  await expect(page.locator('.segmented button.active')).toHaveText('Feminino')
  await page.getByRole('button', { name: 'Masculino', exact: true }).click({ force: true })
  await expect(page.locator('.segmented button.active')).toHaveText('Masculino')
})

test('sem erros de página', async ({ page }) => {
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  await page.goto('/')
  await page.waitForTimeout(2500)
  expect(errors).toEqual([])
})
