import { useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import Modal from './Modal.jsx';

const popular = [
  'aurel tote', 'cashmere knit', 'wool coat', 'loafer', 'scarf', 'leather care kit',
];

const trending = [
  { name: 'The Aurel Tote', cat: 'Bags', price: '€380' },
  { name: 'The Sond Knit', cat: 'Knitwear', price: '€220' },
  { name: 'The Linde Coat', cat: 'Outerwear', price: '€780' },
];

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useStore();
  const [q, setQ] = useState('');

  return (
    <Modal open={searchOpen} onClose={() => setSearchOpen(false)} title="Search">
      <div className="search-wrap">
        <div className="search-input">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products, journals, stores…"
            autoFocus
          />
          {q && (
            <button className="search-clear" onClick={() => setQ('')} aria-label="Clear">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </button>
          )}
        </div>

        <div className="search-group">
          <div className="search-group-title">Popular searches</div>
          <div className="search-chips">
            {popular.map((p) => (
              <button key={p} className="search-chip" onClick={() => setQ(p)}>
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="search-group">
          <div className="search-group-title">Trending</div>
          <ul className="search-trending">
            {trending.map((t) => (
              <li key={t.name}>
                <button onClick={() => setSearchOpen(false)}>
                  <div>
                    <div className="trend-name">{t.name}</div>
                    <div className="trend-cat">{t.cat}</div>
                  </div>
                  <div className="trend-price">{t.price}</div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        .search-wrap { display: flex; flex-direction: column; gap: 26px; }

        .search-input {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 18px;
          border: 1px solid var(--border-strong);
          background: var(--surface);
        }
        .search-input svg { color: var(--text-mute); flex-shrink: 0; }
        .search-input input {
          flex: 1;
          border: 0;
          outline: 0;
          font-family: var(--font-sans);
          font-size: 16px;
          background: transparent;
          color: var(--text);
        }
        .search-input input::placeholder { color: var(--text-mute); }
        .search-clear {
          width: 26px; height: 26px;
          border-radius: 50%;
          background: var(--bg-deep);
          color: var(--text-dim);
          display: grid; place-items: center;
        }

        .search-group-title {
          font-size: 11px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--text-mute);
          font-weight: 500;
          margin-bottom: 12px;
        }

        .search-chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .search-chip {
          padding: 8px 16px;
          background: var(--bg-deep);
          border: 1px solid transparent;
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 14px;
          color: var(--text);
          transition: all 0.2s var(--ease);
          border-radius: 100px;
        }
        .search-chip:hover {
          background: var(--text);
          color: var(--bg);
        }

        .search-trending { list-style: none; display: flex; flex-direction: column; }
        .search-trending li { border-bottom: 1px solid var(--border); }
        .search-trending li:last-child { border-bottom: 0; }
        .search-trending button {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 0;
          background: none;
          text-align: left;
          transition: padding 0.2s var(--ease);
        }
        .search-trending button:hover { padding-left: 8px; }

        .trend-name {
          font-family: var(--font-serif);
          font-size: 1.05rem;
          color: var(--text);
        }
        .trend-cat {
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--text-mute);
          margin-top: 2px;
        }
        .trend-price {
          font-family: var(--font-serif);
          font-size: 1rem;
          color: var(--text);
        }
      `}</style>
    </Modal>
  );
}
