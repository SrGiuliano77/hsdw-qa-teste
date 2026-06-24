// helpers/stealth.js
// Executado no contexto da página (browser), antes de qualquer script do site.

// Remove o sinal navigator.webdriver
Object.defineProperty(navigator, 'webdriver', {
  get: () => undefined,
});

// Simula plugins de um navegador real (Chrome headless costuma vir vazio)
Object.defineProperty(navigator, 'plugins', {
  get: () => [1, 2, 3, 4, 5],
});

// Define linguagens
Object.defineProperty(navigator, 'languages', {
  get: () => ['pt-BR', 'pt', 'en-US', 'en'],
});

// Mascara o objeto chrome (ausente em headless)
window.chrome = window.chrome || { runtime: {} };

// Corrige a checagem de permissões que delata automação
const originalQuery = window.navigator.permissions?.query;
if (originalQuery) {
  window.navigator.permissions.query = (parameters) =>
    parameters.name === 'notifications'
      ? Promise.resolve({ state: Notification.permission })
      : originalQuery(parameters);
}