import { Link } from 'react-router-dom';
import { Section } from '../components/ui/Section.jsx';

export default function ComingSoon({ title }) {
  return (
    <Section>
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="mt-4">This page does not exist.</p>
      <Link to="/" className="mt-6 inline-block border-b-2 border-gold">Go to home</Link>
    </Section>
  );
}
