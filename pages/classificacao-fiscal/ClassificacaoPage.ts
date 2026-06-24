import { Page, expect } from '@playwright/test';

/**
 * Page Object da tela de Classificação Fiscal.
 * Adicione aqui os métodos correspondentes às ações da tela.
 */
export class ClassificacaoPage {
  constructor(private page: Page) {}

  async goto() {
    // Ajuste o path da rota de classificação fiscal do seu sistema
    await this.page.goto('/classificacao-fiscal');
  }

  async isLoaded() {
    // Ajuste para um elemento que confirme que a tela carregou
    await expect(this.page.getByRole('heading', { name: /classifica/i })).toBeVisible();
  }

  // ── Exemplo: buscar um produto por NCM ───────────────────────
  async buscarPorNcm(ncm: string) {
    await this.page.getByPlaceholder(/ncm|código/i).fill(ncm);
    await this.page.getByRole('button', { name: /buscar|pesquisar/i }).click();
  }

  // Adicione novos métodos aqui conforme o sistema evoluir
}