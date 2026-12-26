import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { animate, motion, useReducedMotion } from 'framer-motion';
import { Mail, ExternalLink, Download, ArrowRight, GraduationCap } from 'lucide-react';
import { Section, Reveal } from '../components/ui/Section.jsx';
import ComingSoon from './ComingSoon.jsx';
import site from '../../content/site.json';

// Every JSON file in content/faculty becomes a profile.
export const all = import.meta.glob('../../content/faculty/*.json', { eager: true, import: 'default' });
export const card = 'rounded-lg border border-ink/15 bg-card p-5 shadow-soft';
export const H = ({ children, className = '' }) => <h2 className={`mb-8 text-3xl font-bold ${className}`}>{children}</h2>;

function Count({ to }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => animate(0, to, { duration: 1.2, onUpdate: (v) => setN(Math.round(v)) }).stop, [to]);
  return reduce ? to : n;
}

export function List({ title, items, limit = 6, featured = false }) {
  const [open, setOpen] = useState(false);
  if (!items?.length) return null;
  return (
    <div className="mb-10">
      <h3 className={featured ? 'mb-4 text-2xl text-sky-200' : 'mb-4 text-2xl'}>{title}</h3>
      <ul className={featured ? 'grid gap-3 sm:grid-cols-2' : 'space-y-3'}>
        {(open ? items : items.slice(0, limit)).map((t, i) => (
          <li key={i} className={featured ? 'flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed shadow-sm transition-colors hover:border-gold/60 hover:bg-gold/10' : 'border-l-2 border-gold pl-4 text-sm leading-relaxed'}>
            {featured && <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold" />}
            <span>{t}</span>
          </li>
        ))}
      </ul>
      {items.length > limit && <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mt-4 border-b-2 border-gold text-sm font-semibold">{open ? 'Show fewer' : `Show all ${items.length}`}</button>}
    </div>
  );
}

function Timeline({ title, rows }) {
  return (
    <div>
      <H>{title}</H>
      <div className="relative pl-8">
        <motion.span aria-hidden="true" className="absolute bottom-0 left-[13px] top-0 w-0.5 origin-top bg-sky-500/60" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} />
        <ol className="space-y-5">
          {rows.map(([when, what, where], i) => (
            <li key={i} className="relative rounded-xl border border-ink/15 bg-card p-4 shadow-soft transition-colors hover:border-gold/60">
              <span aria-hidden="true" className="absolute -left-8 top-4 grid h-7 w-7 place-items-center rounded-full border-2 border-gold bg-paper text-gold shadow-sm">
                <GraduationCap size={15} />
              </span>
              <p className="font-mono text-sm text-ink/70">{when}</p>
              <p className="mt-1 text-base font-semibold leading-snug">{what}</p>
              <p className="mt-1 text-sm text-ink/75">{where}</p>
            </li>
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
          <motion.li layout key={p.title + p.venue} className={`${card} group`}>
            <p className="font-mono text-xs">{p.year}, {p.type}</p>
            <h3 className="mt-1 text-lg transition-colors group-hover:text-gold">{p.title}</h3>
            <p className="mt-1 text-sm">{p.authors.split('Kajal, G.').map((s, i) => <span key={i}>{i > 0 && <strong>Kajal, G.</strong>}{s}</span>)}</p>
            <p className="text-sm text-ink/75">{p.venue}</p>
            {p.doi && <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer" className="mt-2 inline-block break-all font-mono text-xs underline decoration-gold">{p.doi}</a>}
          </motion.li>
        ))}
      </ul>
    </>
  );
}

function Patents({ items }) {
  const [type, setType] = useState('');
  const [year, setYear] = useState('');
  const getYear = (patent) => {
    const publication = patent.details.find((detail) => detail.startsWith('Date of Publication:'));
    const match = publication?.match(/Date of Publication:\s*\d{2}\.\d{2}\.(\d{4})/);
    return match ? Number(match[1]) : null;
  };
  const getType = (patent) => patent.details.some((detail) => detail.startsWith('Patent Granted No'))
    ? 'Granted Patent'
    : 'Patent Application';
  const types = [...new Set(items.map(getType))];
  const years = [...new Set(items.map(getYear).filter((value) => value !== null))].sort((a, b) => b - a);
  const shown = items.filter((patent) => (!type || getType(patent) === type) && (!year || getYear(patent) === Number(year)));
  const select = (label, value, set, options) => (
    <label className="text-sm">{label}{' '}
      <select value={value} onChange={(e) => set(e.target.value)} className="rounded border border-ink/30 bg-card px-2 py-1">
        <option value="">All</option>{options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        {select('Type', type, setType, types)}
        {select('Year', year, setYear, years)}
        <p aria-live="polite" className="text-sm">{shown.length} of {items.length}</p>
      </div>
      {!shown.length && <p>No patents match these filters. <button type="button" className="border-b-2 border-gold" onClick={() => { setType(''); setYear(''); }}>Reset filters</button></p>}
      <div className="grid gap-4 md:grid-cols-2">
        {shown.map((patent, i) => (
          <Reveal key={patent.title} i={i % 2} className={`${card} group transition-colors hover:border-gold`}>
            <h3 className="text-lg transition-colors group-hover:text-gold">{patent.title}</h3>
            {patent.details.map((detail) => <p key={detail} className="mt-1 font-mono text-xs">{detail}</p>)}
          </Reveal>
        ))}
      </div>
    </>
  );
}

function Programmes({ items }) {
  const [type, setType] = useState('');
  const [year, setYear] = useState('');
  const getType = (item) => {
    const text = item.toLowerCase();
    if (text.includes('faculty development programme') || text.includes('faculty development program') || /\bfdp\b/.test(text)) return 'FDP';
    if (text.includes('workshop')) return 'Workshop';
    if (text.includes('webinar')) return 'Webinar';
    if (text.includes('seminar')) return 'Seminar';
    if (/\bsttp\b|short[\s-]term|training|skill development program|train the trainer/.test(text)) return 'Training';
    if (text.includes('conference')) return 'Conference';
    if (text.includes('course')) return 'Course';
    return 'Other';
  };
  const getYear = (item) => {
    const matches = item.match(/\b(?:19|20)\d{2}\b/g) || [];
    return matches[matches.length - 1] || null;
  };
  const types = [...new Set(items.map(getType))].sort();
  const years = [...new Set(items.map(getYear).filter(Boolean))].sort((a, b) => Number(b) - Number(a));
  const yearOptions = items.some((item) => !getYear(item)) ? [...years, 'Undated'] : years;
  const shown = items.filter((item) => (
    (!type || getType(item) === type)
    && (!year || (year === 'Undated' ? !getYear(item) : getYear(item) === year))
  ));
  const select = (label, value, set, options) => (
    <label className="text-sm">{label}{' '}
      <select value={value} onChange={(e) => set(e.target.value)} className="rounded border border-ink/30 bg-card px-2 py-1">
        <option value="">All</option>{options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        {select('Type', type, setType, types)}
        {select('Year', year, setYear, yearOptions)}
        <p aria-live="polite" className="text-sm">{shown.length} of {items.length}</p>
      </div>
      {!shown.length
        ? <p>No programmes match these filters. <button type="button" className="border-b-2 border-gold" onClick={() => { setType(''); setYear(''); }}>Reset filters</button></p>
        : <List title="Courses, FDPs and workshops" items={shown} featured />}
    </>
  );
}

export default function Profile() {
  const { slug = 'gianender-kajal' } = useParams();
  const p = all[`../../content/faculty/${slug}.json`];
  const reduceMotion = useReducedMotion();
  useEffect(() => { if (p) document.title = `${p.name} | ${site.collegeName}`; }, [p]);
  if (!p) return <ComingSoon title="Page not found" />;
  const dept = site.departments.find((d) => d.id === p.departmentId)?.name;
  const designationParts = p.designation.split(' | ');
  const chapters = p.publications.filter((x) => x.type === 'Book chapter').length;
  const stats = [
    { value: 14, suffix: '+', label: 'Years of Academic & Research Experience' },
    { value: 25, suffix: '+', label: 'Journal & Conference Papers' },
    { value: p.patents.length, suffix: '+', label: 'Patents & Designs' },
    { value: chapters, suffix: '', label: 'Book Chapters' },
    { value: 10, suffix: '+', label: 'NPTEL Certifications' },
    { value: p.awards.length, suffix: '', label: 'Awards' },
    { value: 100, suffix: '+', label: 'FDPs & Certification Programmes' },
    { value: p.guidance.pg + p.guidance.ug, suffix: '+', label: 'PG & UG Students Guided' },
  ];
  const leadershipItems = (p.leadership || []).map((item) => {
    const separator = item.indexOf(':');
    return {
      title: separator >= 0 ? item.slice(0, separator).trim() : 'Institutional Contribution',
      description: separator >= 0 ? item.slice(separator + 1).trim() : item,
    };
  });
  const nameParts = p.name.trim().split(/\s+/);
  const highlightedName = nameParts.pop();
  const namePrefix = nameParts.join(' ');
  return (
    <>
      <Section id="About" className="circuit scroll-mt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_460px]">
          <div>
            <h1 className="text-center font-body text-4xl font-extrabold tracking-tight md:text-left md:text-6xl">
              <span className="relative inline-block">
                <motion.span
                  aria-hidden="true"
                  className="absolute -left-5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-yellow-500 shadow-[0_0_12px_rgba(217,154,43,0.8)]"
                  animate={reduceMotion ? { opacity: 1 } : { opacity: [1, 0, 1] }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                />
                {namePrefix}{namePrefix && ' '}<span className="text-yellow-400">{highlightedName}</span>
              </span>
            </h1>
            <p className="mt-3 flex flex-wrap justify-center gap-2 text-center font-semibold md:justify-start md:text-left">
              <span className="inline-block max-w-full rounded-md border border-sky-400/50 bg-sky-400/10 px-2 py-1 text-sm text-sky-300 md:text-lg">{designationParts[0]}</span>
              {designationParts.length > 1 && <span className="inline-block max-w-full rounded-md border border-sky-400/50 bg-sky-400/10 px-2 py-1 text-sm text-sky-300 md:text-lg">{designationParts.slice(1).join(' | ')}</span>}
            </p>
            <p className="mt-2 text-center md:text-left">
              <span className="inline-block max-w-full rounded-md border border-sky-400/50 bg-sky-400/10 px-2 py-1 text-sm leading-relaxed text-sky-300">{dept}</span>
            </p>
            <p className="mt-2 text-center text-sm md:text-left">
              <span className="inline-block max-w-full rounded-md border border-sky-400/50 bg-sky-400/10 px-2 py-1 leading-relaxed text-sky-300">{p.qualifications}</span>
            </p>
            <p className="mt-5 max-w-2xl leading-relaxed">{p.bio}</p>
            <div aria-label="Professional memberships" className="mt-5 flex flex-wrap gap-2">
              {p.membershipBadges?.map((membership) => (
                <span key={membership} className="rounded-md border border-gold/40 bg-navy/5 px-3 py-1.5 font-mono text-xs font-medium text-ink">
                  {membership}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a href={`mailto:${p.email}`} className="inline-flex items-center gap-2 font-medium hover:text-gold">
                <Mail size={16} aria-hidden="true" />{p.email}
              </a>
              <a href={`mailto:${p.alternateEmail}`} className="inline-flex items-center gap-2 font-medium hover:text-gold">
                <Mail size={16} aria-hidden="true" />{p.alternateEmail}
              </a>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`${import.meta.env.BASE_URL}dr-gianender-kajal-academic-cv.docx`}
                download="Dr-Gianender-Kajal-Academic-CV.docx"
                className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 font-semibold text-navy shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <Download size={18} aria-hidden="true" />Download Full Academic CV
              </a>
              <a href="/#Publications" className="inline-flex items-center gap-2 rounded-lg border border-ink/20 bg-card px-5 py-3 font-semibold transition-colors hover:border-gold">
                Explore Publications <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {Object.entries(p.links).map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md border border-ink/30 bg-card px-3 py-2 text-sm hover:border-gold">{name}<ExternalLink size={14} /></a>)}
            </div>
          </div>
          <div className="relative order-first mx-auto w-full max-w-[420px] lg:order-none lg:max-w-[370px] xl:max-w-[450px]">
            <div className="absolute -right-5 -top-10 z-10 flex items-center gap-3 rounded-2xl border border-sky-300/30 bg-navy/90 px-3 py-2.5 text-ivory shadow-2xl backdrop-blur-md">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-950 font-body text-lg font-extrabold text-gold">15+</span>
              <span className="text-xs leading-tight text-ivory/70">
                Dedicated
                <strong className="mt-0.5 block text-sm text-ivory">Years in Academia<br />and Industry</strong>
              </span>
            </div>
            <img
              src={p.photo.startsWith('data:') ? p.photo : import.meta.env.BASE_URL + p.photo}
              alt={p.name}
              width="350"
              height="436"
              className="w-full rounded-xl border-4 border-gold object-contain shadow-[0_20px_60px_rgba(217,154,43,0.28)]"
            />
          </div>
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {stats.map(({ value, suffix, label }) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-[#071527] px-4 py-5 text-center shadow-soft">
              <dd className="font-body text-3xl font-bold text-gold md:text-4xl"><Count to={value} />{suffix}</dd>
              <dt className="mt-2 text-xs leading-relaxed text-ivory/70">{label}</dt>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="Research" navy className="scroll-mt-20">
        <H>Research interests</H>
        <div className="flex flex-wrap gap-3">{p.researchInterests.map((r, i) => <Reveal key={r} i={i % 5}><span className="inline-block rounded-full border border-gold px-4 py-2 text-sm transition-colors hover:bg-gold/20">{r}</span></Reveal>)}</div>
      </Section>
      <Section id="Leadership" className="scroll-mt-20">
        <div className="mb-9 max-w-3xl">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold">Academic Impact</p>
          <h2 className="mb-8 text-3xl font-bold transition-colors hover:text-gold">
            Academic Leadership &amp; Institutional Contributions
          </h2>
          <p className="-mt-4 text-sm leading-relaxed text-ink/70">
            Leadership across accreditation, academic quality, student mentorship, and industry collaboration.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {leadershipItems.map(({ title, description }, i) => (
            <Reveal key={title} i={i % 3} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-2xl border border-ink/10 border-l-4 border-l-gold/70 bg-card p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy font-mono text-sm font-bold text-gold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-gold/60 to-transparent" />
                </div>
                <h3 className="text-lg font-bold leading-snug transition-colors group-hover:text-gold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      <div id="Experience" className="scroll-mt-16"><Section>
        <div className="grid gap-12 md:grid-cols-2">
          <Timeline title="Professional Journey" rows={p.experience.map((e) => [e.period, e.role, e.organisation])} />
          <Timeline title="Academic Qualifications" rows={p.education.map((e) => [e.year, e.degree, [e.institution, e.grade].filter(Boolean).join(', ')])} />
        </div>
      </Section></div>
      <div id="Publications" className="scroll-mt-16"><Section><H>Publications</H><Publications items={p.publications} /></Section></div>
      <div id="Patents" className="scroll-mt-16"><Section navy>
        <H>Patents and designs</H>
        <Patents items={p.patents} />
      </Section></div>
      <div id="Awards" className="scroll-mt-20"><Section>
        <H>Awards and achievements</H>
        <List title="Awards" items={p.awards} featured />
        <List title="Talks and presentations" items={p.talks} featured />
        <List title="Reviewing and organising" items={p.service} featured />
        <List title="Recognitions" items={p.recognitions} featured />
        <List title="Professional memberships" items={p.memberships} featured />
      </Section></div>
      <div id="Teaching" className="scroll-mt-16"><Section navy>
        <H>Teaching and guidance</H>
        <p className="mb-8 inline-block rounded-xl border border-sky-400/40 bg-sky-400/10 px-4 py-2 text-lg font-semibold text-sky-200 shadow-sm">
          {p.guidance.pg} PG and {p.guidance.ug} UG students guided
        </p>
        <List title="Courses taught" items={p.courses} limit={9} featured />
        <List title="Guided research topics" items={p.guidance.topics} featured />
        <div id="Projects" className="scroll-mt-20"><List title="Theses and projects" items={p.theses} featured /></div>
      </Section></div>
      <div id="Training" className="scroll-mt-16"><Section>
        <H className="text-yellow-400">Training and Skills</H>
        <List title="NPTEL certifications" items={p.certifications} limit={9} featured />
        <div id="FDPs" className="scroll-mt-20"><Programmes items={p.programmes} /></div>
        <List title="Software skills" items={p.skills} limit={11} featured />
      </Section></div>
    </>
  );
}
