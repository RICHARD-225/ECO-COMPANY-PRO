import { AlertCircle, CheckCircle2, Loader2, Mail, MessageCircle, Send } from 'lucide-react';
import { useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { useSearchParams } from 'react-router';
import {
  emptyQuote,
  quoteMailto,
  quoteWhatsapp,
  sendQuote,
  subjectOptions,
  validateQuote,
  web3formsKey,
  type QuoteErrors,
  type QuoteValues,
} from '../../lib/quoteForm';
import { cn } from '../../lib/cn';
import { Button, ButtonLink } from '../ui/Button';

type Status = 'idle' | 'submitting' | 'sent' | 'error' | 'manual';

const fieldOrder: (keyof QuoteValues)[] = ['name', 'email', 'phone', 'company', 'subject', 'message'];

export function QuoteForm() {
  const [params] = useSearchParams();
  const initialSubject = subjectOptions.some((o) => o.value === params.get('objet')) ? params.get('objet')! : '';
  const [values, setValues] = useState<QuoteValues>({ ...emptyQuote, subject: initialSubject });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof QuoteValues, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const directSend = Boolean(web3formsKey);

  const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const name = e.target.name as keyof QuoteValues;
    const next = { ...values, [name]: e.target.value };
    setValues(next);
    if (touched[name]) setErrors(validateQuote(next));
    if (status === 'manual' || status === 'error') setStatus('idle');
  };

  const blur = (name: keyof QuoteValues) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validateQuote(values));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateQuote(values);
    setErrors(found);
    setTouched(Object.fromEntries(fieldOrder.map((f) => [f, true])));
    const firstInvalid = fieldOrder.find((f) => found[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (!directSend) {
      // Aucun service de réception configuré : on ne simule pas d'envoi, on propose la messagerie / WhatsApp.
      setStatus('manual');
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    const botcheck = Boolean((formRef.current?.elements.namedItem('botcheck') as HTMLInputElement | null)?.checked);
    setStatus('submitting');
    try {
      await sendQuote(values, botcheck);
      setStatus('sent');
      setValues(emptyQuote);
      setTouched({});
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : '');
      setStatus('error');
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  if (status === 'sent') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex flex-col items-start py-10 outline-none">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-leaf-50 text-leaf-600 ring-1 ring-leaf-600/20">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-3xl font-semibold text-navy-900">Demande envoyée.</h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-body">
          Merci, votre demande de devis a bien été transmise à notre équipe. Nous vous recontacterons par téléphone ou
          par email.
        </p>
        <Button variant="outline-dark" className="mt-8" icon={null} onClick={() => setStatus('idle')}>
          Envoyer une autre demande
        </Button>
      </div>
    );
  }

  const err = (f: keyof QuoteValues) => (touched[f] ? errors[f] : undefined);

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby="form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom complet" required error={err('name')}>
          {(p) => <input {...p} name="name" autoComplete="name" value={values.name} onChange={update} onBlur={() => blur('name')} />}
        </Field>
        <Field label="Email" required error={err('email')}>
          {(p) => (
            <input {...p} name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={update} onBlur={() => blur('email')} />
          )}
        </Field>
        <Field label="Téléphone" required error={err('phone')}>
          {(p) => (
            <input {...p} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="07 00 00 00 00" value={values.phone} onChange={update} onBlur={() => blur('phone')} />
          )}
        </Field>
        <Field label="Entreprise" hint="Facultatif" error={err('company')}>
          {(p) => <input {...p} name="company" autoComplete="organization" value={values.company} onChange={update} />}
        </Field>
        <Field label="Objet de la demande" required error={err('subject')} className="sm:col-span-2">
          {(p) => (
            <select {...p} name="subject" value={values.subject} onChange={update} onBlur={() => blur('subject')}>
              <option value="" disabled>
                Sélectionnez un objet
              </option>
              {subjectOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field label="Message" required error={err('message')} className="sm:col-span-2">
          {(p) => (
            <textarea
              {...p}
              name="message"
              rows={6}
              maxLength={3000}
              placeholder="Type d’ouvrage, localisation, étape du projet, délais souhaités…"
              value={values.message}
              onChange={update}
              onBlur={() => blur('message')}
              className={cn(p.className, 'h-auto resize-y py-3')}
            />
          )}
        </Field>
      </div>

      {/* Champ piège anti-spam, invisible pour les visiteurs. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <p id="form-note" className="mt-5 text-xs leading-relaxed text-body">
        Les champs marqués <span className="text-ember-500">*</span> sont obligatoires.
        {!directSend && ' Votre demande sera transmise via votre messagerie ou WhatsApp, pré-remplie.'}
      </p>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status === 'manual' && (
          <StatusBox tone="info" title="Dernière étape : choisissez comment nous l’envoyer">
            <p>
              L’envoi direct depuis le site n’est pas encore activé. Votre demande est prête : elle s’ouvrira
              pré-remplie, il vous suffira de l’envoyer.
            </p>
            <FallbackActions values={values} />
          </StatusBox>
        )}
        {status === 'error' && (
          <StatusBox tone="error" title="L’envoi n’a pas abouti">
            <p>
              Votre demande n’a pas pu être transmise{errorMessage ? ` (${errorMessage})` : ''}. Réessayez, ou
              envoyez-la directement :
            </p>
            <FallbackActions values={values} />
          </StatusBox>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        className={cn('mt-7 w-full sm:w-auto', status === 'submitting' && '[&_svg]:animate-spin')}
        disabled={status === 'submitting'}
        icon={status === 'submitting' ? null : directSend ? Send : null}
        iconStart={status === 'submitting' ? Loader2 : undefined}
      >
        {status === 'submitting' ? 'Envoi en cours…' : directSend ? 'Envoyer la demande' : 'Préparer ma demande'}
      </Button>
    </form>
  );
}

function FallbackActions({ values }: { values: QuoteValues }) {
  return (
    <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
      <ButtonLink to={quoteMailto(values)} variant="dark" iconStart={Mail} icon={null}>
        Envoyer par email
      </ButtonLink>
      <ButtonLink to={quoteWhatsapp(values)} variant="primary" iconStart={MessageCircle} icon={null}>
        Envoyer par WhatsApp
      </ButtonLink>
    </div>
  );
}

function StatusBox({ tone, title, children }: { tone: 'info' | 'error'; title: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'mt-6 rounded-2xl border p-5 text-sm leading-relaxed sm:p-6',
        tone === 'info' ? 'border-leaf-600/25 bg-leaf-50 text-navy-900' : 'border-red-300 bg-red-50 text-red-900',
      )}
    >
      <p className="mb-1.5 flex items-center gap-2 font-semibold">
        {tone === 'error' && <AlertCircle className="h-4 w-4" aria-hidden="true" />}
        {title}
      </p>
      {children}
    </div>
  );
}

type ControlProps = {
  id: string;
  required?: boolean;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
  className: string;
};

function Field({
  label,
  required,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: (props: ControlProps) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-semibold text-navy-900">
        <span>
          {label}
          {required && (
            <span className="ml-0.5 text-ember-500" aria-hidden="true">
              *
            </span>
          )}
        </span>
        {hint && <span className="text-xs font-normal text-body">{hint}</span>}
      </label>
      <div className="mt-2">
        {children({
          id,
          required,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': error ? errorId : undefined,
          className: cn(
            'h-12 w-full rounded-xl border bg-mist-50 px-4 text-[15px] text-navy-900 transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-body/50',
            'focus:bg-white focus:outline-none focus:ring-4',
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
              : 'border-mist-200 hover:border-mist-300 focus:border-leaf-600 focus:ring-leaf-600/15',
          ),
        })}
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-red-700">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
