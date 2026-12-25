import { Link } from 'react-router-dom';
import Magnetic from '../components/ui/Magnetic.jsx';
import { Section, Reveal } from '../components/ui/Section.jsx';
import site from '../../content/site.json';

// Step 1 preview of the design system. Step 2 adds the QR code, counters and featured faculty.
export default function Home() {
  return (
    <>
      <Section className="circuit">
        <h1 className="max-w-3xl text-4xl font-bold md:text-6xl">{site.collegeName}</h1>
        {site.tagline && <p className="mt-4 text-lg">{site.tagline}</p>}
        <div className="mt-8 flex flex-wrap gap-4">
          <Magnetic><Link to="/faculty" className="inline-block rounded-md bg-gold px-6 py-3 font-semibold text-navy">Browse faculty</Link></Magnetic>
          <Magnetic><Link to="/research" className="inline-block rounded-md border border-ink px-6 py-3 font-semibold">Explore research</Link></Magnetic>
        </div>
      </Section>
      <Section navy>
        <div className="grid gap-5 md:grid-cols-3">
          {[['Faculty', '/faculty'], ['Research', '/research'], ['Achievements', '/achievements']].map(([t, to], i) => (
            <Reveal key={to} i={i}>
              <Link to={to} className="block rounded-lg border border-ink/20 bg-card p-6 shadow-soft hover:border-gold">
                <h2 className="text-2xl">{t}</h2>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
