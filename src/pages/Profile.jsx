import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { animate, motion, useReducedMotion } from 'framer-motion';
import { Mail, ExternalLink } from 'lucide-react';
import { Section, Reveal } from '../components/ui/Section.jsx';
import Magnetic from '../components/ui/Magnetic.jsx';
import ComingSoon from './ComingSoon.jsx';
import site from '../../content/site.json';

// Every JSON file in content/faculty becomes a profile.
export const all = import.meta.glob('../../content/faculty/*.json', { eager: true, import: 'default' });
export const card = 'rounded-lg border border-ink/15 bg-card p-5 shadow-soft';
export const H = ({ children }) => <h2 className="mb-8 text-3xl font-bold">{children}</h2>;

function Count({ to }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => animate(0, to, { duration: 1.2, onUpdate: (v) => setN(Math.round(v)) }).stop, [to]);
  return reduce ? to : n;
}

export function List({ title, items, limit = 6 }) {
  const [open, setOpen] = useState(false);
  if (!items?.length) return null;
  return (
    <div className="mb-10">
      <h3 className="mb-4 text-2xl">{title}</h3>
      <ul className="space-y-3">
        {(open ? items : items.slice(0, limit)).map((t, i) => <li key={i} className="border-l-2 border-gold pl-4 text-sm leading-relaxed">{t}</li>)}
      </ul>
      {items.length > limit && <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mt-4 border-b-2 border-gold text-sm font-semibold">{open ? 'Show fewer' : `Show all ${items.length}`}</button>}
    </div>
  );
}

function Timeline({ title, rows }) {
  return (
    <div>
      <H>{title}</H>
      <div className="relative pl-6">
        <motion.span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-0.5 origin-top bg-gold" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} />
        <ol className="space-y-6">
          {rows.map(([when, what, where], i) => (
            <li key={i}><p className="font-mono text-sm">{when}</p><p className="font-semibold">{what}</p><p className="text-sm text-ink/75">{where}</p></li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function Publications({ items }) {
  const [type, setType] = useState('');
  const [year, setYear] = useState('');
  const shown = items.filter((p) => (!type || p.type === type) && (!year || p.year === +year));
  const select = (label, value, set, options) => (
    <label className="text-sm">{label}{' '}
      <select value={value} onChange={(e) => set(e.target.value)} className="rounded border border-ink/30 bg-card px-2 py-1">
        <option value="">All</option>{options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        {select('Type', type, setType, [...new Set(items.map((p) => p.type))])}
        {select('Year', year, setYear, [...new Set(items.map((p) => p.year))].sort((a, b) => b - a))}
        <p aria-live="polite" className="text-sm">{shown.length} of {items.length}</p>
      </div>
      {!shown.length && <p>No publications match these filters. <button type="button" className="border-b-2 border-gold" onClick={() => { setType(''); setYear(''); }}>Reset filters</button></p>}
      <ul className="space-y-4">
        {shown.map((p) => (
          <motion.li layout key={p.title + p.venue} className={card}>
            <p className="font-mono text-xs">{p.year}, {p.type}</p>
            <h3 className="mt-1 text-lg">{p.title}</h3>
            <p className="mt-1 text-sm">{p.authors.split('Kajal, G.').map((s, i) => <span key={i}>{i > 0 && <strong>Kajal, G.</strong>}{s}</span>)}</p>
            <p className="text-sm text-ink/75">{p.venue}</p>
            {p.doi && <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer" className="mt-2 inline-block break-all font-mono text-xs underline decoration-gold">{p.doi}</a>}
          </motion.li>
        ))}
      </ul>
    </>
  );
}

export default function Profile() {
  const { slug = 'gianender-kajal' } = useParams();
  const p = all[`../../content/faculty/${slug}.json`];
  useEffect(() => { if (p) document.title = `${p.name} | ${site.collegeName}`; }, [p]);
  if (!p) return <ComingSoon title="Page not found" />;
  const dept = site.departments.find((d) => d.id === p.departmentId)?.name;
  const chapters = p.publications.filter((x) => x.type === 'Book chapter').length;
  const stats = [['Journal and conference papers', p.publications.length - chapters], ['Book chapters', chapters], ['Patents and designs', p.patents.length], ['Awards', p.awards.length]];
  const jump = ['Experience', 'Publications', 'Patents', 'Achievements', 'Teaching', 'Training'];
  return (
    <>
      <Section className="circuit">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_300px]">
          <div>
            <h1 className="text-4xl font-bold md:text-6xl">{p.name}</h1>
            <p className="mt-3 text-lg font-semibold">{p.designation}</p>
            <p>{dept}</p>
            <p className="text-sm">{p.qualifications}</p>
            <p className="mt-5 max-w-2xl leading-relaxed">{p.bio}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Magnetic><a href={`mailto:${p.email}`} className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 font-semibold text-navy"><Mail size={18} />Email</a></Magnetic>
              {Object.entries(p.links).map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md border border-ink/30 bg-card px-3 py-2 text-sm hover:border-gold">{name}<ExternalLink size={14} /></a>)}
            </div>
          </div>
          <img src={p.photo.startsWith('data:') ? p.photo : import.meta.env.BASE_URL + p.photo} alt={p.name} width="350" height="436" className="order-first mx-auto w-56 rounded-lg border-4 border-gold shadow-soft md:order-none md:w-full" />
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map(([label, n]) => <div key={label} className={card}><dd className="font-display text-4xl"><Count to={n} /></dd><dt className="text-sm">{label}</dt></div>)}
        </dl>
        <nav aria-label="Profile sections" className="mt-8 flex flex-wrap gap-4">
          {jump.map((j) => <button key={j} type="button" className="border-b-2 border-gold text-sm" onClick={() => document.getElementById(j)?.scrollIntoView({ behavior: 'smooth' })}>{j}</button>)}
        </nav>
      </Section>
      <Section navy>
        <H>Research interests</H>
        <div className="flex flex-wrap gap-3">{p.researchInterests.map((r, i) => <Reveal key={r} i={i % 5}><span className="inline-block rounded-full border border-gold px-4 py-2 text-sm">{r}</span></Reveal>)}</div>
      </Section>
      <div id="Experience" className="scroll-mt-16"><Section>
        <div className="grid gap-12 md:grid-cols-2">
          <Timeline title="Experience" rows={p.experience.map((e) => [e.period, e.role, e.organisation])} />
          <Timeline title="Education" rows={p.education.map((e) => [e.year, e.degree, [e.institution, e.grade].filter(Boolean).join(', ')])} />
        </div>
      </Section></div>
      <div id="Publications" className="scroll-mt-16"><Section><H>Publications</H><Publications items={p.publications} /></Section></div>
      <div id="Patents" className="scroll-mt-16"><Section navy>
        <H>Patents and designs</H>
        <div className="grid gap-4 md:grid-cols-2">{p.patents.map((x, i) => <Reveal key={x.title} i={i % 2} className={card}><h3 className="text-lg">{x.title}</h3>{x.details.map((d) => <p key={d} className="mt-1 font-mono text-xs">{d}</p>)}</Reveal>)}</div>
      </Section></div>
      <div id="Achievements" className="scroll-mt-16"><Section>
        <H>Achievements</H>
        <List title="Awards" items={p.awards} />
        <List title="Talks and presentations" items={p.talks} />
        <List title="Reviewing and organising" items={p.service} />
        <List title="Recognitions" items={p.recognitions} />
        <List title="Professional memberships" items={p.memberships} />
      </Section></div>
      <div id="Teaching" className="scroll-mt-16"><Section navy>
        <H>Teaching and guidance</H>
        <p className="mb-8 text-lg">{p.guidance.pg} PG and {p.guidance.ug} UG students guided</p>
        <List title="Courses taught" items={p.courses} limit={9} />
        <List title="Guided research topics" items={p.guidance.topics} />
        <List title="Theses and projects" items={p.theses} />
        <List title="Academic leadership" items={p.leadership} limit={4} />
      </Section></div>
      <div id="Training" className="scroll-mt-16"><Section>
        <H>Training and skills</H>
        <List title="NPTEL certifications" items={p.certifications} limit={9} />
        <List title="Courses, FDPs and workshops" items={p.programmes} />
        <List title="Software skills" items={p.skills} limit={11} />
      </Section></div>
    </>
  );
}
