import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Section, Reveal } from '../components/ui/Section.jsx';
import { all, card } from './Profile.jsx';
import site from '../../content/site.json';

const faculty = Object.values(all);
const deptName = (id) => site.departments.find((d) => d.id === id)?.name;

export default function Directory() {
  const [q, setQ] = useState('');
  const [dept, setDept] = useState('');
  const [role, setRole] = useState('');
  const [order, setOrder] = useState(1);
  const shown = faculty
    .filter((f) => f.name.toLowerCase().includes(q.toLowerCase()) && (!dept || f.departmentId === dept) && (!role || f.designation === role))
    .sort((a, b) => order * a.name.localeCompare(b.name));
  const field = 'w-full rounded-md border border-ink/30 bg-card px-3 py-2 md:w-auto';
  return (
    <Section>
      <h1 className="mb-6 text-4xl font-bold">Faculty directory</h1>
      <div className="mb-8 flex flex-wrap gap-3">
        <input aria-label="Search by name" placeholder="Search by name" value={q} onChange={(e) => setQ(e.target.value)} className={field} />
        <select aria-label="Department" value={dept} onChange={(e) => setDept(e.target.value)} className={field}>
          <option value="">All departments</option>{site.departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <select aria-label="Designation" value={role} onChange={(e) => setRole(e.target.value)} className={field}>
          <option value="">All designations</option>{[...new Set(faculty.map((f) => f.designation))].map((r) => <option key={r}>{r}</option>)}
        </select>
        <select aria-label="Sort" value={order} onChange={(e) => setOrder(+e.target.value)} className={field}>
          <option value={1}>Name A to Z</option><option value={-1}>Name Z to A</option>
        </select>
      </div>
      {!shown.length && <p>No faculty match these filters. <button type="button" className="border-b-2 border-gold" onClick={() => { setQ(''); setDept(''); setRole(''); }}>Reset filters</button></p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((f, i) => (
          <Reveal key={f.slug} i={i}>
            <Link to={`/faculty/${f.slug}`} className={`group block ${card} hover:border-gold`}>
              <div className="overflow-hidden rounded-md"><img loading="lazy" src={f.photo.startsWith('data:') ? f.photo : import.meta.env.BASE_URL + f.photo} alt={f.name} className="aspect-[4/5] w-full object-cover transition-transform group-hover:scale-105" /></div>
              <h2 className="mt-4 text-xl">{f.name}</h2>
              <p className="text-sm font-semibold">{f.designation}</p>
              <p className="text-sm">{deptName(f.departmentId)}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
