import { useStore } from '../context/StoreContext.jsx';
import './Related.css';

// Note: each item also carries `id`, `price`, and the data needed to add to the cart.
const items = [
  {
    id: 'sond-knit',
    name: 'The Sond Knit',
    desc: 'Cashmere crew, undyed',
    price: 220,
    color: 'Oat',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&q=80&auto=format',
  },
  {
    id: 'linde-coat',
    name: 'The Linde Coat',
    desc: 'Wool overcoat, charcoal',
    price: 780,
    color: 'Charcoal',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&q=80&auto=format',
  },
  {
    id: 'atria-loafer',
    name: 'The Atria Loafer',
    desc: 'Hand-welted leather, two colors',
    price: 420,
    color: 'Cognac',
    image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=700&q=80&auto=format',
  },
  {
    id: 'mira-scarf',
    name: 'The Mira Scarf',
    desc: 'Brushed lambswool, oversize',
    price: 120,
    color: 'Camel',
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=700&q=80&auto=format',
  },
];

export default function Related() {
  const { addToBag } = useStore();

  return (
    <section className="related" id="related">
      <div className="container">
        <header className="related-header reveal">
          <div>
            <div className="eyebrow">You may also like</div>
            <h2 className="display-title related-title">
              From the <em>collection.</em>
            </h2>
          </div>
          <a href="#" className="related-all" onClick={(e) => e.preventDefault()}>
            <span>Shop all</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </header>

        <div className="related-grid">
          {items.map((it) => (
            <article key={it.id} className="product-card">
              <div className="card-img">
                <img src={it.image} alt={it.name} loading="lazy" />
                <button
                  type="button"
                  className="card-quick"
                  onClick={() => addToBag(it)}
                >
                  Quick add — €{it.price}
                </button>
              </div>
              <div className="card-meta">
                <div>
                  <div className="card-name">{it.name}</div>
                  <div className="card-desc">{it.desc}</div>
                </div>
                <div className="card-price">€{it.price}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
