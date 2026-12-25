import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import site from '../../../content/site.json';

const links = [['/', 'Home'], ['/research', 'Research'], ['/achievements', 'Achievements'], ['/contact', 'Contact']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.theme = dark ? 'dark' : 'light'; } catch { /* storage blocked */ }
  }, [dark]);

  const items = links.map(([to, label]) => (
    <NavLink key={to} to={to} className={({ isActive }) => `border-b-2 py-2 text-sm font-medium ${isActive ? 'border-gold' : 'border-transparent hover:border-gold/50'}`}>{label}</NavLink>
  ));
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3">
        <Link to="/" className="mr-auto font-display text-base md:text-lg font-bold">Gianender's Portfolio</Link>
        <div className="hidden gap-6 md:flex">{items}</div>
        <button type="button" onClick={() => setDark(!dark)} aria-label={dark ? 'Use light theme' : 'Use dark theme'} className="p-2">
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu" className="p-2 md:hidden">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && <div onClick={() => setOpen(false)} className="absolute inset-x-0 top-full flex max-h-[75vh] flex-col items-start gap-2 overflow-y-auto border-b border-ink/10 bg-paper px-5 pb-4 shadow-soft md:hidden">{items}</div>}
    </header>
  );
}
