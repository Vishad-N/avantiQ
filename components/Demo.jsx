'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { CONFIRMED, LINKS } from '@/lib/confirm';

const Ctx = createContext(() => {});

/* the hidden source value: the page and the part of it the button sits in, e.g. "solutions#accounts-payable" */
const sourceOf = el => {
  const page = location.pathname.replace(/^\/|\/$/g, '') || 'home';
  const part = el.closest('section[id], footer, header');
  return part ? `${page}#${part.id || part.tagName.toLowerCase()}` : page;
};

export function DemoButton({ className = 'btn btn-p', children = 'Request a Demo' }) {
  const open = useContext(Ctx);
  return <button type="button" className={className} onClick={e => open(sourceOf(e.currentTarget))} aria-haspopup="dialog">{children}</button>;
}

const LEAD = 'Tell us about a process that takes too much time or carries too much risk. We will demonstrate a relevant workflow and discuss how AvantiQ can support your requirements.';

/* one form, in the dialog and in the last Home section. Without `source` it names itself after where it sits. */
export function DemoForm({ source, onSent }) {
  const [state, setState] = useState({ step: 'idle' });

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ step: 'sending' });
    try {
      const r = await fetch('/api/demo/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, source: source ?? sourceOf(form) }) });
      if (r.ok) { onSent?.(); return setState({ step: 'sent' }); }
      const body = await r.json().catch(() => ({}));
      setState({ step: 'failed', message: body.error });
    } catch {
      setState({ step: 'failed' });
    }
  }

  if (state.step === 'sent') return <p className="lead" role="status">Thank you. We will contact you to arrange a demonstration.</p>;
  return (
    <form className="form" onSubmit={send}>
      <label className="full">Name<input name="name" required autoComplete="name" /></label>
      <label>Work email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Company<input name="company" required autoComplete="organization" /></label>
      {CONFIRMED.countryField && <label className="full">Country or region (optional)<input name="country" autoComplete="country-name" /></label>}
      <label className="full">Which process would you like to improve? (optional)<textarea name="process" rows={3} maxLength={1000} /></label>
      <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <p className="fine full">Please do not submit credentials or confidential business documents. See our <a href={LINKS.privacy} target="_blank" rel="noopener">Privacy Policy</a>.</p>
      <button className="btn btn-p full" type="submit" disabled={state.step === 'sending'}>{state.step === 'sending' ? 'Sending' : 'Request a Demo'}</button>
      <p className="fine full err" role="alert">
        {state.step === 'failed' && <>{state.message || 'Your request could not be sent. Please try again.'} You can also email <a href="mailto:info@soothsayeranalytics.com?subject=AvantiQ%20demo%20request">info@soothsayeranalytics.com</a>.</>}
      </p>
    </form>
  );
}

export const DemoIntro = ({ id }) => (
  <>
    <h2 id={id}>Which Process Would You Start With?</h2>
    <p className="lead small">{LEAD}</p>
  </>
);

export function DemoProvider({ children }) {
  const ref = useRef(null);
  const [source, setSource] = useState('home');
  /* a sent form is replaced by a fresh one the next time the dialog opens */
  const [round, setRound] = useState(0);
  const sent = useRef(false);
  const open = useCallback(from => {
    setSource(from);
    if (sent.current) { sent.current = false; setRound(n => n + 1); }
    ref.current?.showModal();
  }, []);
  useEffect(() => {
    const d = ref.current;
    const backdrop = e => { if (e.target === d) d.close(); };
    d.addEventListener('click', backdrop);
    return () => d.removeEventListener('click', backdrop);
  }, []);

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog ref={ref} aria-labelledby="f-title">
        <button type="button" className="x" aria-label="Close" onClick={() => ref.current.close()}>×</button>
        <DemoIntro id="f-title" />
        <DemoForm key={round} source={source} onSent={() => { sent.current = true; }} />
      </dialog>
    </Ctx.Provider>
  );
}
