import { Page } from '@playwright/test';

/**
 * Page Object da tela de MFA (terceira tela do login Keycloak)
 */
export class MfaPage {
  constructor(private page: Page) {}

  async fillCode(code: string) {
    // Ajuste o seletor se o seu MFA tiver inputs separados por dígito
    await this.page.getByLabel(/código|code|one.time/i).fill(code);
  }

  async submit() {
    await this.page.getByRole('button', { name: /verificar|confirm|submit/i }).click();
  }

  async enterCode(code: string) {
    await this.fillCode(code);
    await this.submit();
  }
}