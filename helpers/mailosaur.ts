import MailosaurClient from 'mailosaur';

/**
 * Busca o código MFA enviado por e-mail via Mailosaur.
 * Aguarda até `timeout` ms pelo e-mail chegar.
 * Usa `receivedAfter` para ignorar e-mails antigos na inbox.
 */
export async function getMfaCode(receivedAfter: Date): Promise<string> {
  const client = new MailosaurClient(process.env.MAILOSAUR_API_KEY!);

  const email = await client.messages.get(
    process.env.MAILOSAUR_SERVER_ID!,
    { sentTo: process.env.USER_EMAIL! },
    { timeout: 30_000, receivedAfter }
  );

  // Tenta extrair o código via propriedade automática do Mailosaur,
  // com fallback para regex de 6 dígitos no corpo do e-mail
  const code =
    email.html?.codes?.[0]?.value ??
    email.text?.codes?.[0]?.value ??
    email.text?.body?.match(/\b(\d{6})\b/)?.[1];

  if (!code) {
    throw new Error(
      `Código MFA não encontrado no e-mail.\nConteúdo recebido:\n${email.text?.body}`
    );
  }

  return code;
}