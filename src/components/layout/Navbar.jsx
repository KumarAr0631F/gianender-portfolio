import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Award, BookOpen, BriefcaseBusiness, Building2, Contact, FileText, FlaskConical,
  FolderKanban, GraduationCap, Menu, Moon, Sun, UserRound, X,
} from 'lucide-react';
import QRCard from '../ui/QRCard.jsx';

const facultyPhoto = `${import.meta.env.BASE_URL}images/faculty/gianender-kajal.jpg`;

const links = [
  { to: '/#About', label: 'About', Icon: UserRound },
  { to: '/#Experience', label: 'Experience', Icon: BriefcaseBusiness },
  { to: '/research', label: 'Research', Icon: FlaskConical },
  { to: '/#Leadership', label: 'Academic Leadership', Icon: Building2 },
  { to: '/#Projects', label: 'Projects', Icon: FolderKanban },
  { to: '/#Publications', label: 'Publications', Icon: BookOpen },
  { to: '/#Patents', label: 'Patents', Icon: FileText },
  { to: '/#Teaching', label: 'Teaching', Icon: GraduationCap },
  { to: '/#Awards', label: 'Awards', Icon: Award },
  { to: '/#FDPs', label: 'FDPs', Icon: FlaskConical },
  { to: '/contact', label: 'Contact', Icon: Contact },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const location = useLocation();
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => setOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    const isProfilePage = location.pathname === '/' || location.pathname.startsWith('/faculty/');
    if (!isProfilePage) {
      setActiveSection('');
      return undefined;
    }

    const sectionIds = ['About', 'Research', 'Experience', 'Leadership', 'Projects', 'Publications', 'Patents', 'Teaching', 'Awards', 'FDPs'];

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.3;
      const active = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean)
        .map((section) => ({ section, bounds: section.getBoundingClientRect() }))
        .filter(({ bounds }) => bounds.top <= marker)
        .sort((a, b) => b.bounds.top - a.bounds.top)[0]?.section;

      if (active) setActiveSection(active.id);
      else if (window.scrollY < 20) setActiveSection('About');
    };

    updateActiveSection();
    const timer = window.setTimeout(updateActiveSection, 350);
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [location.pathname]);
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.theme = dark ? 'dark' : 'light'; } catch { /* storage blocked */ }
  }, [dark]);

  const items = links.map(({ to, label, Icon }) => {
    const [path, hash] = to.split('#');
    const isProfilePage = location.pathname === '/' || location.pathname.startsWith('/faculty/');
    const active = hash
      ? isProfilePage && activeSection === hash
      : location.pathname === path || (label === 'Research' && isProfilePage && activeSection === 'Research');
    const hoverColor = label === 'Academic Leadership' ? 'hover:text-gold' : 'hover:text-ink';
    return (
      <Link
        key={to}
        to={to}
        onClick={() => setOpen(false)}
        aria-current={active ? 'page' : undefined}
        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
          active ? 'bg-navy text-gold' : `text-ink/75 hover:bg-ink/5 ${hoverColor}`
        }`}
      >
        <Icon size={17} aria-hidden="true" />
        {label}
      </Link>
    );
  });

  const themeToggle = (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-label={dark ? 'Use light theme' : 'Use dark theme'}
      className="inline-flex items-center gap-2 rounded-xl border border-ink/10 px-3 py-2 text-sm text-ink/75 transition-colors hover:border-gold hover:text-ink"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
      <span>{dark ? 'Light theme' : 'Dark theme'}</span>
    </button>
  );

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r border-ink/10 bg-paper px-4 py-6 md:flex">
        <Link to="/" className="mb-8 flex flex-col items-center gap-2 px-3 text-center">
          <img src={facultyPhoto} alt="" width="64" height="64" className="h-16 w-16 shrink-0 rounded-full border-2 border-gold object-cover" />
          <span>
            <span className="block font-display text-lg font-bold leading-tight">Dr. Gianender Kajal</span>
            <span className="mt-1 block text-xs text-ink/60">Academician &amp; Researcher</span>
          </span>
        </Link>
        <div className="mb-6 mt-1 w-full px-3">
          <QRCard compact showDownload={false} />
        </div>
        <nav aria-label="Main" className="flex-1 space-y-1 overflow-y-auto">{items}</nav>
        <div className="mt-5 border-t border-ink/10 pt-4">{themeToggle}</div>
      </aside>

      <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper md:hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="font-display font-bold">Dr. Gianender Kajal</Link>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDark(!dark)} aria-label={dark ? 'Use light theme' : 'Use dark theme'} className="rounded-lg p-2 text-ink">
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="rounded-lg p-2 text-ink">
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            aria-label="Main"
            className="absolute inset-x-0 top-full z-50 max-h-[75vh] space-y-1 overflow-y-auto border-b border-ink/10 bg-paper/80 px-4 py-3 shadow-2xl backdrop-blur-xl"
          >
            {items}
          </nav>
        )}
      </header>
    </>
  );
}
