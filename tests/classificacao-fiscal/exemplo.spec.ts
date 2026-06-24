import { test, expect } from '@playwright/test';
import { ClassificacaoPage } from '../../pages/classificacao-fiscal/ClassificacaoPage';

// A sessão autenticada já está carregada via storageState no playwright.config.ts
// Não é necessário fazer login aqui

test.describe('Classificação Fiscal', () => {

  test('deve carregar a tela de classificação fiscal', async ({ page }) => {
    const classificacao = new ClassificacaoPage(page);
    await classificacao.goto();
    await classificacao.isLoaded();
  });

  test('deve buscar produto por NCM', async ({ page }) => {
    const classificacao = new ClassificacaoPage(page);
    await classificacao.goto();
    await classificacao.buscarPorNcm('8471.30.19');

    // Ajuste o expect para o que o sistema exibe após a busca
    await expect(page.getByRole('table')).toBeVisible();
  });

});