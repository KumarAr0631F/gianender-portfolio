import site from '../../../content/site.json';
import faculty from '../../../content/faculty/gianender-kajal.json';

export default function Footer() {
  return (
    <footer className="border-t-2 border-gold/95 bg-navy text-ivory">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 md:grid-cols-[1fr_auto] md:items-end md:py-8">
        <div>
          <p className="font-display text-base font-bold text-gold">{faculty.name}</p>
          <p className="mt-1 text-[12px] font-semibold text-ivory/90">
            {faculty.designation} · {faculty.qualifications}
          </p>
          <p className="mt-1 text-[10px] leading-relaxed text-ivory/55">
            Department of Robotics &amp; AI / {site.collegeName}
          </p>
        </div>

        <div className="md:text-right">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
            <a href="#main" className="text-xs text-ivory/75 transition-colors hover:text-gold">Top</a>
            <a href="/" className="text-xs text-ivory/75 transition-colors hover:text-gold">About</a>
            <a href="/#Publications" className="text-xs text-ivory/75 transition-colors hover:text-gold">Publications</a>
            <a href="/#Patents" className="text-xs text-ivory/75 transition-colors hover:text-gold">Patents</a>
            <a
              href={`${import.meta.env.BASE_URL}dr-gianender-kajal-academic-cv.docx`}
              download="Dr-Gianender-Kajal-Academic-CV.docx"
              className="text-xs text-ivory/75 transition-colors hover:text-gold"
            >
              Download CV
            </a>
          </nav>
          <p className="mt-5 text-[10px] leading-relaxed text-ivory/45 md:mt-4">
            © {new Date().getFullYear()} {faculty.name}. All Rights Reserved.
            <span className="hidden md:inline"><br /></span>
            <span className="md:hidden"> </span>
            Official Academic Portfolio
          </p>
        </div>
      </div>
    </footer>
  );
}
