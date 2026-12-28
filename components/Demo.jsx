'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const Ctx = createContext(() => {});
export const useDemo = () => useContext(Ctx);
export const AREAS = ['Platform overview','Intelligent Accounts Payable','Financial Intelligence and Research','Manufacturing Disruption Intelligence','Risk and Red Flag Detection','Intelligent Customer Support','Custom use case','Trust and governance','Developer walkthrough','First workflow discussion'];

export function DemoButton({ area = 'Platform overview', className = 'btn btn-p', children = 'Request a Demo' }) {
  const open = useDemo();
  return <button type="button" className={className} onClick={() => open(area)} aria-haspopup="dialog">{children}</button>;
}

export function DemoProvider({ children }) {
  const ref = useRef(null);
  const [area, setArea] = useState(AREAS[0]);
  const [state, setState] = useState({ step: 'idle' });
  const open = useCallback(a => {
    setArea(a);
    setState(s => (s.step === 'sent' ? { step: 'idle' } : s));
    ref.current?.showModal();
  }, []);
  useEffect(() => {
    const d = ref.current;
    const backdrop = e => { if (e.target === d) d.close(); };
    d.addEventListener('click', backdrop);
    return () => d.removeEventListener('click', backdrop);
  }, []);

  async function send(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState({ step: 'sending' });
    try {
      const r = await fetch('/api/demo.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, page: location.href }) });
      if (r.ok) return setState({ step: 'sent' });
      const body = await r.json().catch(() => ({}));
      setState({ step: 'failed', message: body.error });
    } catch {
      setState({ step: 'failed' });
    }
  }

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog ref={ref} aria-labelledby="f-title">
        <button type="button" className="x" aria-label="Close" onClick={() => ref.current.close()}>×</button>
        <h2 id="f-title">See how AvantiQ handles a business workflow.</h2>
        {state.step === 'sent' ? (
          <p className="lead" role="status">Thank you for your interest in AvantiQ. Your request has been received. Our team will contact you to discuss the next step.</p>
        ) : (
          <>
            <p className="lead small">A guided walkthrough of an example business workflow, from the first request to a human decision, with reviewed knowledge, the Admin workspace and cost visibility.</p>
            <form className="form" onSubmit={send}>
              <label>Name<input name="name" required autoComplete="name" /></label>
              <label>Work email<input name="email" type="email" required autoComplete="email" /></label>
              <label>Company<input name="company" required autoComplete="organization" /></label>
              <label>Role (optional)<input name="role" autoComplete="organization-title" /></label>
              <label className="full">Area of interest (optional)
                <select name="area" value={area} onChange={e => setArea(e.target.value)}><option value="">Not sure yet</option>{AREAS.map(a => <option key={a}>{a}</option>)}</select>
              </label>
              <label className="full">Brief description of your use case (optional)<textarea name="description" rows={3} maxLength={1000} /></label>
              <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              <p className="fine full">Please do not submit credentials or confidential business documents. See our <a href="/privacy/" target="_blank" rel="noopener">Privacy Notice</a> for information about how your details are handled.</p>
              <button className="btn btn-p full" type="submit" disabled={state.step === 'sending'}>{state.step === 'sending' ? 'Sending' : 'Submit'}</button>
              <p className="fine full err" role="alert">
                {state.step === 'failed' && <>{state.message || 'Your request could not be sent. Please try again.'} You can also email <a href="mailto:info@soothsayeranalytics.com?subject=AvantiQ%20demo%20request">info@soothsayeranalytics.com</a>.</>}
              </p>
            </form>
          </>
        )}
      </dialog>
    </Ctx.Provider>
  );
}
