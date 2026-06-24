import { Page } from '@playwright/test';

/**
 * Page Object da tela de senha (segunda tela do login Keycloak)
 */
export class PasswordPage {
  constructor(private page: Page) {}

  async fillPassword(password: string) {
    await this.page.getByLabel('Password').fill(password);
  }

  async submit() {
    await this.page.getByRole('button', { name: 'Sign In' }).click();
  }

  async enterPassword(password: string) {
    await this.fillPassword(password);
    await this.submit();
  }
}