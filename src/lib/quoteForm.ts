import { services } from '../content/services';
import { site, whatsappUrl } from '../content/site';

export type QuoteValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
};

export type QuoteErrors = Partial<Record<keyof QuoteValues, string>>;

export const emptyQuote: QuoteValues = { name: '', email: '', phone: '', company: '', subject: '', message: '' };

export const subjectOptions = [
  ...services.map((s) => ({ value: s.id, label: s.title })),
  { value: 'missions-complementaires', label: 'Mission complémentaire (structures, TCE, CCTP…)' },
  { value: 'autre', label: 'Autre demande' },
];

export const subjectLabel = (value: string) => subjectOptions.find((o) => o.value === value)?.label ?? value;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateQuote(v: QuoteValues): QuoteErrors {
  const errors: QuoteErrors = {};
  if (v.name.trim().length < 2) errors.name = 'Indiquez votre nom complet.';
  if (!v.email.trim()) errors.email = 'Indiquez votre adresse email.';
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = 'Cette adresse email ne semble pas valide.';
  const digits = v.phone.replace(/\D/g, '');
  if (!digits) errors.phone = 'Indiquez un numéro pour vous rappeler.';
  else if (digits.length < 8 || digits.length > 15 || !/^[+\d\s().-]+$/.test(v.phone.trim()))
    errors.phone = 'Ce numéro de téléphone ne semble pas valide.';
  if (!v.subject) errors.subject = 'Choisissez l’objet de votre demande.';
  if (v.message.trim().length < 20) errors.message = 'Décrivez votre projet en quelques phrases (20 caractères minimum).';
  else if (v.message.length > 3000) errors.message = 'Votre message est trop long (3000 caractères maximum).';
  return errors;
}

function summary(v: QuoteValues): string {
  const lines = [`Nom : ${v.name}`, `Email : ${v.email}`, `Téléphone : ${v.phone}`];
  if (v.company) lines.push(`Entreprise : ${v.company}`);
  lines.push(`Objet : ${subjectLabel(v.subject)}`, '', v.message);
  return lines.join('\n');
}

export function quoteMailto(v: QuoteValues): string {
  const subject = `Demande de devis — ${subjectLabel(v.subject)}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary(v))}`;
}

export function quoteWhatsapp(v: QuoteValues): string {
  return whatsappUrl(`Bonjour ${site.legalName}, je souhaite une demande de devis.\n\n${summary(v)}`);
}

/** Clé Web3Forms (variable d'environnement). Sans clé, aucun envoi direct n'est possible. */
export const web3formsKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() || '';

export async function sendQuote(v: QuoteValues, botcheck: boolean): Promise<void> {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: web3formsKey,
      subject: `Demande de devis — ${subjectLabel(v.subject)}`,
      from_name: 'Site web ECO-COMPANY',
      replyto: v.email,
      nom: v.name,
      email: v.email,
      telephone: v.phone,
      entreprise: v.company || '—',
      objet: subjectLabel(v.subject),
      message: v.message,
      botcheck,
    }),
  });
  const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || `Erreur ${res.status}`);
  }
}
