import { useState, type FormEvent } from 'react';
import { FORM_INTEGRATION, sendInquiry, type InquiryData } from '../lib/inquiry';
import { useT } from '../i18n';

type Status = 'idle' | 'sending' | 'success' | 'fallback' | 'error';
type Field = 'name' | 'email' | 'message';
type Errors = Partial<Record<Field, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass = (invalid: boolean) =>
  `block w-full bg-transparent border px-4 py-3 text-sm text-[#faf6f0] placeholder:text-[#faf6f0]/30 transition-colors focus:border-[#ffc2e8] ${
    invalid ? 'border-[#ff9d9d]/70' : 'border-[#faf6f0]/20'
  }`;

export default function InquiryForm() {
  const t = useT();
  const f = t.contact.form;
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  /** True until a provider (Formspree/Web3Forms) is configured in lib/inquiry.ts. */
  const fallback = FORM_INTEGRATION.provider === null;

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (status === 'sending') return;
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const data: InquiryData = {
      name: String(fd.get('name') ?? ''),
      company: String(fd.get('company') ?? ''),
      email: String(fd.get('email') ?? ''),
      eventType: String(fd.get('eventType') ?? ''),
      message: String(fd.get('message') ?? ''),
    };

    // Honeypot: bots fill the invisible field — pretend success and stop.
    if (String(fd.get('website') ?? '') !== '') {
      setStatus('success');
      return;
    }

    const errs: Errors = {};
    if (!data.name.trim()) errs.name = f.required;
    if (!data.email.trim()) errs.email = f.required;
    else if (!EMAIL_RE.test(data.email.trim())) errs.email = f.emailInvalid;
    if (!data.message.trim()) errs.message = f.required;
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const first = Object.keys(errs)[0] as Field;
      document.getElementById(`field-${first}`)?.focus();
      return;
    }

    setStatus('sending');
    const result = await sendInquiry(data, t.contact.email);
    if (result.mode === 'mailto') {
      window.location.href = result.mailtoUrl;
      setStatus('fallback');
    } else if (result.ok) {
      form.reset();
      setStatus('success');
    } else {
      setStatus('error');
    }
  };

  const clear = (field: Field) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  const errorText = (field: Field) =>
    errors[field] ? (
      <p id={`error-${field}`} role="alert" className="mt-2 text-xs text-[#ff9d9d]">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-7">
      <div>
        <label htmlFor="field-name" className="block text-[11px] uppercase tracking-wide-2 text-[#faf6f0]/70">
          {f.name}
        </label>
        <input
          id="field-name"
          name="name"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'error-name' : undefined}
          onInput={() => clear('name')}
          className={`mt-2.5 ${inputClass(!!errors.name)}`}
        />
        {errorText('name')}
      </div>

      <div>
        <label htmlFor="field-company" className="block text-[11px] uppercase tracking-wide-2 text-[#faf6f0]/70">
          {f.company}
        </label>
        <input id="field-company" name="company" type="text" autoComplete="organization" className={`mt-2.5 ${inputClass(false)}`} />
      </div>

      <div>
        <label htmlFor="field-email" className="block text-[11px] uppercase tracking-wide-2 text-[#faf6f0]/70">
          {f.email}
        </label>
        <input
          id="field-email"
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'error-email' : undefined}
          onInput={() => clear('email')}
          className={`mt-2.5 ${inputClass(!!errors.email)}`}
        />
        {errorText('email')}
      </div>

      <div>
        <label htmlFor="field-type" className="block text-[11px] uppercase tracking-wide-2 text-[#faf6f0]/70">
          {f.type}
        </label>
        <select
          id="field-type"
          name="eventType"
          className="mt-2.5 block w-full appearance-none bg-transparent border border-[#faf6f0]/20 px-4 py-3 text-sm text-[#faf6f0] transition-colors focus:border-[#ffc2e8]"
        >
          {f.typeOptions.map((option) => (
            <option key={option} value={option} className="bg-[#000a38] text-[#faf6f0]">
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="field-message" className="block text-[11px] uppercase tracking-wide-2 text-[#faf6f0]/70">
          {f.message}
        </label>
        <textarea
          id="field-message"
          name="message"
          rows={5}
          placeholder={f.messageHint}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'error-message' : undefined}
          onInput={() => clear('message')}
          className={`mt-2.5 resize-y ${inputClass(!!errors.message)}`}
        />
        {errorText('message')}
      </div>

      {/* Honeypot — invisible to visitors, aria-hidden from assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="field-website">{f.honeypot}</label>
        <input id="field-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full sm:w-auto text-[11px] uppercase tracking-wide-2 bg-[#ffc2e8] text-[#010f50] px-10 py-4 font-semibold hover:bg-[#ffd9ef] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? f.sending : f.submit}
      </button>

      <div aria-live="polite">
        {status === 'success' && <p className="text-sm text-[#b8e6d0]">{f.success}</p>}
        {status === 'fallback' && <p className="text-sm text-[#b8e6d0]">{f.successFallback}</p>}
        {status === 'error' && (
          <p role="alert" className="text-sm text-[#ff9d9d]">
            {f.error}
          </p>
        )}
      </div>

      {fallback && status === 'idle' && (
        <p className="text-xs text-[#faf6f0]/50 font-light leading-relaxed">{f.noteFallback}</p>
      )}
    </form>
  );
}
