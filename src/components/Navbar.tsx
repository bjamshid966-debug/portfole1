import { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import { translations, Lang } from '../translations';

interface NavbarProps {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'uz', label: 'UZ' },
];

export default function Navbar({ lang, setLang }: NavbarProps) {
  const t = translations[lang].nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: t.about },
    { href: '#skills', label: t.skills },
    { href: '#projects', label: t.projects },
    { href: '#experience', label: t.experience },
    { href: '#services', label: 'Services' },
    { href: '#contact', label: t.contact },
  ];

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-gray-950/90 backdrop-blur-md border-b border-cyan-900/30 shadow-lg shadow-black/40' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNav('#home'); }}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
            <Code2 size={16} className="text-cyan-400" />
          </div>
          <span className="font-bold text-white tracking-tight text-lg">BJ<span className="text-cyan-400">.</span></span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="text-gray-400 hover:text-cyan-400 text-sm font-medium tracking-wide transition-colors duration-200 relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-400 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-1 bg-gray-900/60 border border-gray-800/60 rounded-lg p-1">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${
                lang === l.code
                  ? 'bg-cyan-500 text-gray-950'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-gray-950/95 backdrop-blur-md border-t border-gray-800/60 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="text-gray-300 hover:text-cyan-400 text-sm font-medium text-left transition-colors"
            >
              {l.label}
            </button>
          ))}
          <div className="flex gap-2 pt-2 border-t border-gray-800/60">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => { setLang(l.code); setOpen(false); }}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${
                  lang === l.code ? 'bg-cyan-500 text-gray-950' : 'text-gray-400 border border-gray-700 hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
