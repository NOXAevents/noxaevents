/**
 * Contact-form integration layer.
 *
 * The website is a static GitHub Pages site, so the form must call an external
 * endpoint to deliver inquiries to eventsnoxa@gmail.com. Until a provider is
 * chosen and activated, the form runs in "fallback" mode: it opens the visitor's
 * e-mail program with a pre-filled message (clearly labelled in the UI).
 *
 * To finish the integration after the decision between Formspree and Web3Forms:
 *
 * Formspree (free tier ~50 submissions/month):
 *   1. Register at https://formspree.io with eventsnoxa@gmail.com and confirm it.
 *   2. Create a form, copy its ID.
 *   3. Set: provider: 'formspree', endpoint: 'https://formspree.io/f/<ID>'
 *
 * Web3Forms (free tier ~250 submissions/month):
 *   1. Request an access key at https://web3forms.com (it is e-mailed to you).
 *   2. Set: provider: 'web3forms', endpoint: 'https://api.web3forms.com/submit',
 *           accessKey: '<ACCESS KEY>'
 *
 * Notes:
 * - The endpoint / access key are identifiers, not secrets: they are visible in
 *   the frontend bundle by design. Abuse is mitigated by the provider-side spam
 *   protection plus the honeypot field in InquiryForm.
 * - Never place any other secret (passwords, API tokens) into frontend code.
 */

export type FormProvider = 'formspree' | 'web3forms';

export interface FormIntegration {
  provider: FormProvider | null;
  endpoint: string | null;
  accessKey?: string;
}

/** No provider configured yet — the form uses the e-mail fallback. */
export const FORM_INTEGRATION: FormIntegration = {
  provider: null,
  endpoint: null,
};

export interface InquiryData {
  name: string;
  company: string;
  email: string;
  eventType: string;
  message: string;
}

export type SendResult =
  | { mode: 'endpoint'; ok: true }
  | { mode: 'endpoint'; ok: false }
  | { mode: 'mailto'; mailtoUrl: string };

/** Builds the fallback mailto: URL with a pre-filled, URL-encoded message. */
export function buildMailto(inquiry: InquiryData, recipient: string): string {
  const subject = `Dopyt z webu — ${inquiry.eventType}`;
  const lines = [
    `Meno: ${inquiry.name}`,
    inquiry.company ? `Spoločnosť: ${inquiry.company}` : '',
    `E-mail: ${inquiry.email}`,
    `Typ podujatia: ${inquiry.eventType}`,
    '',
    inquiry.message,
  ].filter((line) => line !== '');
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Sends the inquiry. Without a configured endpoint it returns the mailto URL
 * for the caller to open. With a provider it POSTs JSON and reports success.
 */
export async function sendInquiry(inquiry: InquiryData, recipient: string): Promise<SendResult> {
  const cfg = FORM_INTEGRATION;

  if (!cfg.provider || !cfg.endpoint) {
    return { mode: 'mailto', mailtoUrl: buildMailto(inquiry, recipient) };
  }

  try {
    let body: Record<string, string>;
    if (cfg.provider === 'web3forms') {
      body = { access_key: cfg.accessKey ?? '', ...inquiry };
    } else {
      body = { ...inquiry };
    }
    const res = await fetch(cfg.endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return { mode: 'endpoint', ok: res.ok };
  } catch {
    return { mode: 'endpoint', ok: false };
  }
}
