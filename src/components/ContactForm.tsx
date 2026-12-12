import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Send, Loader2 } from 'lucide-react';

const LIMITS = { name: 100, email: 254, message: 2000 } as const;
// Clé de site Turnstile : publique par conception (la clé SECRÈTE reste côté serveur).
const rawKey: unknown = import.meta.env.VITE_TURNSTILE_SITE_KEY;
const SITE_KEY = typeof rawKey === 'string' ? rawKey : '';
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;

interface FormState { name: string; email: string; message: string; website: string }
type Status = 'idle' | 'sending' | 'success' | 'error';

const initial: FormState = { name: '', email: '', message: '', website: '' };

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [token, setToken] = useState('');
  const boxRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef('');

  useEffect(() => {
    const box = boxRef.current;
    if (!SITE_KEY || !box) return;
    let cancelled = false;
    const mount = () => {
      if (cancelled || !window.turnstile) return;
      widgetId.current = window.turnstile.render(box, {
        sitekey: SITE_KEY,
        theme: 'dark',
        callback: setToken,
        'expired-callback': () => setToken(''),
        'error-callback': () => setToken(''),
      });
    };
    if (window.turnstile) mount();
    else {
      let s = document.querySelector<HTMLScriptElement>('script[data-turnstile]');
      if (!s) {
        s = document.createElement('script');
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        s.async = true;
        s.dataset.turnstile = '1';
        document.head.appendChild(s);
      }
      s.addEventListener('load', mount);
    }
    return () => {
      cancelled = true;
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = '';
    };
  }, []);

  const resetCaptcha = () => {
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
    setToken('');
  };

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!form.name.trim() || !EMAIL_RE.test(form.email.trim()) || form.message.trim().length < 10) {
      setStatus('error');
      setError('Veuillez renseigner un nom, un email valide et un message (10 caractères minimum).');
      return;
    }
    if (SITE_KEY && !token) {
      setStatus('error');
      setError('Veuillez valider la vérification anti-robot.');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, turnstileToken: token }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setForm(initial);
      setStatus('success');
      resetCaptcha();
    } catch {
      resetCaptcha();
      setStatus('error');
      setError('L’envoi a échoué. Veuillez réessayer dans quelques minutes.');
    }
  };

  const field = 'w-full rounded-xl border border-white/10 bg-night/60 px-4 py-3 text-slate-100 placeholder:text-slate-500';

  return (
    <form onSubmit={onSubmit} className="glass space-y-4 p-6 sm:p-8" noValidate>
      <div className="hidden" aria-hidden="true">
        <label>Ne pas remplir<input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} /></label>
      </div>
      <div>
        <label htmlFor="name" className="mb-1 block text-sm text-slate-300">Nom</label>
        <input id="name" name="name" required maxLength={LIMITS.name} autoComplete="name" value={form.name} onChange={onChange} className={field} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm text-slate-300">Email</label>
        <input id="email" name="email" type="email" required maxLength={LIMITS.email} autoComplete="email" value={form.email} onChange={onChange} className={field} />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm text-slate-300">Message</label>
        <textarea id="message" name="message" required rows={5} maxLength={LIMITS.message} value={form.message} onChange={onChange} className={field} />
        <p className="mt-1 text-right text-xs text-slate-500">{form.message.length}/{LIMITS.message}</p>
      </div>
      {SITE_KEY && <div ref={boxRef} />}
      <button type="submit" disabled={status === 'sending'} className="inline-flex items-center gap-2 rounded-xl bg-electric px-6 py-3 font-medium text-white transition hover:bg-blue-500 disabled:opacity-60">
        {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
        Envoyer
      </button>
      <p role="status" aria-live="polite" className={status === 'error' ? 'text-red-400' : 'text-cyan'}>
        {status === 'success' && 'Merci, votre message a bien été envoyé.'}
        {status === 'error' && error}
      </p>
    </form>
  );
}
