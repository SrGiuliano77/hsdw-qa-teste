import path from 'path';
import { test as setup, expect, chromium } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PasswordPage } from '../pages/PasswordPage';
import { MfaPage } from '../pages/MfaPage';
import { getMfaCode } from '../helpers/mailosaur';

const SESSION_FILE = path.join(__dirname, '..', 'playwright', '.auth', 'session.json');
const BASE_URL = process.env.BASE_URL ?? 'https://app.sandboxhsdw.com.br';

setup('autenticar e salvar sessão', async () => {
  const browser = await chromium.launch({
    headless: false,
    args: [
      '--disable-blink-features=AutomationControlled',
      '--disable-infobars',
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
    ],
  });

  const context = await browser.newContext({
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
    baseURL: BASE_URL,
    // User agent de Chrome real no Windows
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
    viewport: { width: 1280, height: 720 },
    // Permissões comuns de browser humano
    permissions: ['geolocation', 'notifications'],
    extraHTTPHeaders: {
      'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
    },
  });

  // Remove o sinal `navigator.webdriver` que o Cloudflare detecta
  // Injeta script de stealth no browser para evitar detecção do Cloudflare
  await context.addInitScript({ path: path.join(__dirname, '..', 'helpers', 'stealth.js') });

  const page = await context.newPage();

  const email    = process.env.USER_EMAIL!;
  const password = process.env.USER_PASSWORD!;
  const testStart = new Date();

  try {
    // ── Passo 1: Tela de e-mail ────────────────────────────────
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.enterEmail(email);

    // ── Passo 2: Tela de senha ─────────────────────────────────
    const passwordPage = new PasswordPage(page);
    await passwordPage.enterPassword(password);

    // ── Passo 3: Tela de MFA ───────────────────────────────────
    const code = await getMfaCode(testStart);
    console.log(`✅ Código MFA obtido: ${code}`);

    const mfaPage = new MfaPage(page);
    await mfaPage.enterCode(code);

    // ── Passo 4: Confirma login concluído ──────────────────────
    await expect(page).toHaveURL(/app\.sandboxhsdw\.com\.br/, { timeout: 15_000 });
    console.log(`✅ Login concluído. URL: ${page.url()}`);

    // ── Passo 5: Salva sessão para reutilização ────────────────
    await context.storageState({ path: SESSION_FILE });
    console.log(`✅ Sessão salva em: ${SESSION_FILE}`);

  } finally {
    await browser.close();
  }
});