import { useState } from 'react';
import './ProductDetails.css';

const sections = [
  {
    title: 'Description',
    body: 'A clean, generous everyday bag with a single magnetic closure and a slim interior pocket. Cut from a single piece of vegetable-tanned Italian leather and hand-stitched in our Tuscan workshop. The Aurel is unlined by design — the inside ages along with the outside.',
  },
  {
    title: 'Materials',
    body: 'Vegetable-tanned full-grain leather from Conceria Walpier in Tuscany. Solid brass hardware, hand-finished. Cotton thread, waxed. No animal byproducts beyond the leather itself; no plastics in the construction.',
  },
  {
    title: 'Dimensions',
    body: 'Height 33 cm · Width 38 cm · Depth 14 cm. Handle drop 22 cm. Weight 720 g. Capacity ~14L — fits a 14" laptop, a hardcover book, a water bottle, and a small camera comfortably.',
  },
  {
    title: 'Care',
    body: 'No conditioner needed for the first six months — your skin oils will do the work. After that, a light treatment with neutral leather balm twice a year. Avoid prolonged direct sun and contact with light fabrics until the patina sets.',
  },
  {
    title: 'Shipping & returns',
    body: 'Free EU shipping on orders over €200, 3–5 business days. Worldwide shipping via DHL at cost. 30-day returns on unused items. Lifetime free repairs (you pay shipping one way).',
  },
];

export default function ProductDetails() {
  // Open-only: clicking a row opens it; multiple can be open; never closes.
  const [openSet, setOpenSet] = useState(new Set([0])); // first one open by default
  const expand = (i) => {
    setOpenSet((prev) => {
      if (prev.has(i)) return prev;
      return new Set(prev).add(i);
    });
  };

  return (
    <section className="details">
      <div className="container-narrow">
        <div className="details-header reveal">
          <div className="eyebrow accent">Product details</div>
        </div>

        <div className="details-list">
          {sections.map((s, i) => {
            const isOpen = openSet.has(i);
            return (
              <div
                className={`detail-row ${isOpen ? 'open' : ''}`}
                key={s.title}
              >
                <button
                  className="detail-q"
                  onClick={() => expand(i)}
                  aria-expanded={isOpen}
                >
                  <span className="detail-title">{s.title}</span>
                  <span className="detail-icon" aria-hidden="true">
                    {isOpen ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                      </svg>
                    )}
                  </span>
                </button>
                <div className="detail-a">
                  <p>{s.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
