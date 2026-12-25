import { useState } from 'react';
import { Section } from '../components/ui/Section.jsx';
import { all, card, H, Publications } from './Profile.jsx';

const people = Object.values(all).filter((f) => !f.sample);
const pubs = people.flatMap((f) => f.publications);
const patents = people.flatMap((f) => f.patents);
const patentYear = (p) => +p.details.join(' ').match(/Publication\s*:\s*\d{2}\.\d{2}\.(\d{4})/)?.[1];
const years = [...new Set([...pubs.map((p) => p.year), ...patents.map(patentYear)])].filter(Boolean).sort();
const rows = years.map((y) => [y, pubs.filter((p) => p.year === y).length, patents.filter((p) => patentYear(p) === y).length]);
const max = Math.max(...rows.flatMap((r) => r.slice(1)));
const Bar = ({ n, color, label }) => (
  <div className="flex items-center gap-2">
    <span className={`h-3 rounded-sm ${color}`} style={{ width: `${(n / max) * 80}%` }} />
    <span className="text-xs">{n}<span className="sr-only"> {label}</span></span>
  </div>
);

export default function Research() {
  const [q, setQ] = useState('');
  const has = (text) => text.toLowerCase().includes(q.trim().toLowerCase());
  const foundPubs = pubs.filter((p) => has(`${p.title} ${p.authors} ${p.venue}`));
  const foundPatents = patents.filter((p) => has(`${p.title} ${p.details.join(' ')}`));
  return (
    <>
      <Section>
        <h1 className="mb-8 text-4xl font-bold">Research hub</h1>
        <H>Output by year</H>
        <p className="mb-4 flex gap-5 text-sm"><span><i className="mr-1 inline-block h-3 w-3 bg-gold" />Publications</span><span><i className="mr-1 inline-block h-3 w-3 bg-forest" />Patents and designs</span></p>
        <ul className="max-w-2xl space-y-3">
          {rows.map(([y, a, b]) => <li key={y} className="grid grid-cols-[4rem_1fr] items-center"><span className="font-mono text-sm">{y}</span><div><Bar n={a} color="bg-gold" label="publications" /><Bar n={b} color="bg-forest" label="patents and designs" /></div></li>)}
        </ul>
        <label className="mt-12 block max-w-md text-sm font-semibold">Search publications and patents
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} className="mt-1 w-full rounded-md border border-ink/30 bg-card px-3 py-2" />
        </label>
      </Section>
      <Section><H>Publications</H>{foundPubs.length ? <Publications items={foundPubs} /> : <p>No publications contain “{q}”.</p>}</Section>
      <Section navy>
        <H>Patents and designs</H>
        {!foundPatents.length && <p>No patents or designs contain “{q}”.</p>}
        <div className="grid gap-4 md:grid-cols-2">{foundPatents.map((x) => <div key={x.title} className={card}><h3 className="text-lg">{x.title}</h3>{x.details.map((d) => <p key={d} className="mt-1 font-mono text-xs">{d}</p>)}</div>)}</div>
      </Section>
    </>
  );
}
