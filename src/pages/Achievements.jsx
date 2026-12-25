import { Award } from 'lucide-react';
import { Section, Reveal } from '../components/ui/Section.jsx';
import { all, card, List } from './Profile.jsx';

const people = Object.values(all).filter((f) => !f.sample);
const get = (key) => people.flatMap((f) => f[key] || []);

export default function Achievements() {
  return (
    <>
      <Section>
        <h1 className="mb-8 text-4xl font-bold">Achievements</h1>
        <div className="grid gap-5 md:grid-cols-3">
          {get('awards').map((a, i) => <Reveal key={a} i={i} className={card}><Award className="mb-3 text-gold" size={32} /><p>{a}</p></Reveal>)}
        </div>
      </Section>
      <Section navy>
        <List title="Talks and presentations" items={get('talks')} />
        <List title="Recognitions" items={get('recognitions')} />
        <List title="Reviewing and organising" items={get('service')} />
      </Section>
    </>
  );
}
