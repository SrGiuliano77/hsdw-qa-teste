import { Page } from '@playwright/test';

/**
 * Page Object da tela de e-mail (primeira tela do login Keycloak)
 */
export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto(process.env.BASE_URL ?? 'https://app.sandboxhsdw.com.br');
    await this.page.getByLabel('Endereço de e-mail').waitFor({ state: 'visible', timeout: 15_000 });
  }

  async fillEmail(email: string) {
    await this.page.getByLabel('Endereço de e-mail').fill(email);
  }

  async submit() {
    await this.page.getByRole('button', { name: 'Entrar' }).click();
  }

  async enterEmail(email: string) {
    await this.fillEmail(email);
    await this.submit();
  }
}