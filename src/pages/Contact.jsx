import { useState } from 'react';
import { Section } from '../components/ui/Section.jsx';
import QRCard from '../components/ui/QRCard.jsx';
import site from '../../content/site.json';

const empty = { name: '', email: '', subject: '', message: '' };
const labels = { name: 'Your name', email: 'Your email', subject: 'Subject', message: 'Message' };
const missing = { name: 'Enter your name', email: 'Enter your email address', subject: 'Enter a subject', message: 'Write your message' };
const check = (k, v) => (!v.trim() ? missing[k] : k === 'email' && !/^\S+@\S+\.\S+$/.test(v.trim()) ? 'Use a format like name@example.com' : '');

export default function Contact() {
  const [v, setV] = useState(empty);
  const [err, setErr] = useState({});
  const [status, setStatus] = useState('');
  const [failureMessage, setFailureMessage] = useState('');
  const mailto = `mailto:${site.contactEmail}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(v.message)}`;

  const send = async (e) => {
    e.preventDefault();
    const found = Object.fromEntries(Object.keys(v).map((k) => [k, check(k, v[k])]));
    setErr(found);
    const bad = Object.keys(found).find((k) => found[k]);
    if (bad) return document.getElementById(bad).focus();
    if (import.meta.env.VITE_SINGLE) return setStatus('preview');
    setStatus('sending');
    setFailureMessage('');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.contactEmail}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...v, _subject: `Portfolio contact: ${v.subject}`, _replyto: v.email }),
      });
      let data;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      if (!res.ok || String(data?.success).toLowerCase() !== 'true') {
        throw new Error(data?.message || `Message could not be sent (HTTP ${res.status}).`);
      }
      setV(empty);
      setErr({});
      setStatus('sent');
    } catch (error) {
      setFailureMessage(error instanceof Error ? error.message : 'An unexpected error prevented the message from being sent.');
      setStatus('failed');
    }
  };

  return (
    <Section className="circuit">
      <h1 className="text-4xl font-bold">Contact</h1>
      <p className="mt-3">Write here or email <a href={`mailto:${site.contactEmail}`} className="break-all underline decoration-gold">{site.contactEmail}</a></p>
      <div className="mt-8 grid gap-12 md:grid-cols-[1fr_320px]">
        <form noValidate onSubmit={send} className="space-y-4 rounded-lg border border-ink/15 bg-card p-6 shadow-soft">
          {Object.keys(empty).map((k) => {
            const Tag = k === 'message' ? 'textarea' : 'input';
            return (
              <div key={k}>
                <label htmlFor={k} className="mb-1 block text-sm font-semibold">{labels[k]}</label>
                <Tag id={k} type={k === 'email' ? 'email' : undefined} rows={k === 'message' ? 5 : undefined} autoComplete={k === 'name' || k === 'email' ? k : 'off'}
                  value={v[k]} disabled={status === 'sending'} aria-invalid={!!err[k]} aria-describedby={err[k] ? `${k}-error` : undefined}
                  onChange={(e) => {
                    setV({ ...v, [k]: e.target.value });
                    if (err[k]) setErr({ ...err, [k]: check(k, e.target.value) });
                    if (status !== 'sending') setStatus('');
                  }}
                  onBlur={() => v[k] && setErr({ ...err, [k]: check(k, v[k]) })}
                  className="w-full rounded-md border border-ink/30 bg-paper px-3 py-2" />
                {err[k] && <p id={`${k}-error`} className="mt-1 text-sm font-semibold">⚠ {err[k]}</p>}
              </div>
            );
          })}
          <button type="submit" disabled={status === 'sending'} className="rounded-md bg-gold px-6 py-3 font-semibold text-navy">{status === 'sending' ? 'Sending…' : 'Send message'}</button>
          <p role="status">
            {status === 'sent' && 'Message sent. The reply will come to your email address.'}
            {status === 'failed' && <>Your message wasn’t sent: {failureMessage} Your details are still in the form. Try again or <a href={mailto} className="underline">send it by email</a>.</>}
            {status === 'preview' && <>This preview can’t send messages. <a href={mailto} className="underline">Send it by email</a> instead.</>}
          </p>
        </form>
        <QRCard downloadDesktopOnly />
      </div>
    </Section>
  );
}
