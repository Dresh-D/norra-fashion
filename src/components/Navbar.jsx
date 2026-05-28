import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import './Navbar.css';

// Anchor links point to real sections on the page (no dead "#" links)
const links = [
  { href: '#product', label: 'Shop' },
  { href: '#craft', label: 'Story' },
  { href: '#related', label: 'Collection' },
  { href: '#newsletter', label: 'Letters' },
];

export default function Navbar() {
  const {
    bagCount,
    setCartOpen,
    setSearchOpen,
    setAccountOpen,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [bagBump, setBagBump] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    if (bagCount === 0) return;
    setBagBump(true);
    const t = setTimeout(() => setBagBump(false), 600);
    return () => clearTimeout(t);
  }, [bagCount]);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div className="announce">
        <div className="container">
          Complimentary shipping on orders over €200 · Made in Italy
        </div>
      </div>

      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <button
            className={`burger ${open ? 'open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>

          <nav className="nav-links">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#"
            className="brand"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <span className="brand-name">Norra</span>
          </a>

          <div className="nav-actions">
            <button className="nav-icon" aria-label="Search" onClick={() => setSearchOpen(true)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            <button className="nav-icon" aria-label="Account" onClick={() => setAccountOpen(true)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>
            <button
              className={`nav-icon bag ${bagBump ? 'bump' : ''}`}
              aria-label={`Bag, ${bagCount} items`}
              onClick={() => setCartOpen(true)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 7h14l-1.5 13a2 2 0 0 1-2 1.8h-9a2 2 0 0 1-2-1.8L5 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              {bagCount > 0 && <span className="bag-count">{bagCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`mobile-menu ${open ? 'open' : ''}`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      >
        <div className="mobile-menu-inner" onClick={(e) => e.stopPropagation()}>
          <nav className="mobile-menu-links">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  setTimeout(() => scrollTo(l.href), 280);
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="mobile-meta">
            <button onClick={() => { setOpen(false); setAccountOpen(true); }}>Sign in</button>
            <button onClick={() => { setOpen(false); setSearchOpen(true); }}>Search</button>
            <button onClick={() => { setOpen(false); setCartOpen(true); }}>
              Bag {bagCount > 0 && `(${bagCount})`}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
