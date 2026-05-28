import { useStore } from '../context/StoreContext.jsx';
import './Footer.css';

// Each footer link does something real — scroll to a section OR open an info modal.
// No dead "#" links anywhere.
const buildGroups = (actions) => [
  {
    title: 'Shop',
    links: [
      { label: 'New arrivals', action: () => actions.scrollTo('#product') },
      { label: 'Bags',         action: () => actions.scrollTo('#product') },
      { label: 'Knitwear',     action: () => actions.scrollTo('#related') },
      { label: 'Outerwear',    action: () => actions.scrollTo('#related') },
      { label: 'Footwear',     action: () => actions.scrollTo('#related') },
      { label: 'Gift cards',   action: () => actions.info('Gift cards', (
        <>
          <p>Norra gift cards are delivered by email within minutes of purchase. Available from €50.</p>
          <p>Recipients can redeem them online — no expiry, no service fees.</p>
        </>
      )) },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Shipping & returns', action: () => actions.info('Shipping & returns', (
        <>
          <p>Free shipping across the EU on orders over €200, 3–5 business days. Worldwide via DHL at cost.</p>
          <p>30 days to return unused items, free within the EU. Initiate a return from your account or by writing to help@norra.eu.</p>
        </>
      )) },
      { label: 'Sizing', action: () => actions.info('Sizing', (
        <p>Knitwear fits true to size. Outerwear runs a touch generous (intentionally — most pieces are meant to layer). Footwear runs half a size large; size down if you&apos;re between.</p>
      )) },
      { label: 'Care', action: () => actions.info('Care', (
        <>
          <p>Leather: no conditioner for the first six months. After that, a light neutral balm twice a year.</p>
          <p>Cashmere &amp; wool: hand wash cold, lay flat to dry. No tumble drying, ever.</p>
        </>
      )) },
      { label: 'Repairs', action: () => actions.info('Repairs', (
        <p>Every Norra piece comes with a lifetime free-repair guarantee. Send it to our Lisbon workshop (you pay shipping one way) and we&apos;ll bring it back to life.</p>
      )) },
      { label: 'Contact', action: () => actions.info('Contact us', (
        <>
          <p><strong>Customer care:</strong> help@norra.eu · weekdays 9–18 CET</p>
          <p><strong>Press:</strong> press@norra.eu</p>
          <p><strong>Wholesale:</strong> trade@norra.eu</p>
        </>
      )) },
      { label: 'FAQ', action: () => actions.info('Frequently asked', (
        <>
          <p><strong>How are pieces made?</strong> By hand, by five craftspeople outside Florence.</p>
          <p><strong>Can I cancel an order?</strong> Within 24 hours of purchase, yes. After that, made-to-order pieces have already entered production.</p>
          <p><strong>Do you have a physical store?</strong> Lisbon (Chiado) and Copenhagen (Nørrebro). Visit by appointment.</p>
        </>
      )) },
    ],
  },
  {
    title: 'Norra',
    links: [
      { label: 'Our story',     action: () => actions.scrollTo('#craft') },
      { label: 'Journal',       action: () => actions.info('Journal', <p>Quarterly essays on craft, slow consumption, and the people behind our work. The latest issue ships with every order.</p>) },
      { label: 'Stores',        action: () => actions.info('Visit us', (
        <>
          <p><strong>Lisbon</strong> · Rua das Flores 42, 1200-194 · Tue–Sat 11–19</p>
          <p><strong>Copenhagen</strong> · Jægersborggade 8, 2200 · Wed–Sat 12–18</p>
        </>
      )) },
      { label: 'Sustainability', action: () => actions.info('Sustainability', (
        <>
          <p>We make small batches, only when ordered. No seasonal collections, no markdowns.</p>
          <p>Materials are sourced from a handful of European partners we&apos;ve visited and verified.</p>
          <p>1% of revenue funds reforestation of Mediterranean oak forests.</p>
        </>
      )) },
      { label: 'Press',   action: () => actions.info('Press', <p>Featured in Vogue Scandinavia, Monocle, T Magazine and Cereal. Press kit available on request.</p>) },
      { label: 'Careers', action: () => actions.info('Careers', (
        <>
          <p>We&apos;re a small team. We hire rarely and carefully. Current openings:</p>
          <p><strong>Lisbon</strong> · Senior Pattern Maker · Customer Care Lead</p>
        </>
      )) },
    ],
  },
];

export default function Footer() {
  const { setSearchOpen, setAccountOpen, setCartOpen, setInfoModal } = useStore();

  const actions = {
    scrollTo: (href) => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    info: (title, body) => setInfoModal({ title, body }),
  };

  const groups = buildGroups(actions);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand-mark">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="1.4"/>
                <path d="M7 16 L7 8 L17 16 L17 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
            </div>
            <div className="brand-words">Norra</div>
            <p className="brand-tag">
              Quietly made, slowly worn.<br />
              Lisbon · Copenhagen · Online.
            </p>

            <div className="quick-actions">
              <button className="qa-btn" onClick={() => setSearchOpen(true)}>Search</button>
              <button className="qa-btn" onClick={() => setAccountOpen(true)}>Account</button>
              <button className="qa-btn" onClick={() => setCartOpen(true)}>Bag</button>
            </div>

            <div className="lang">
              <button className="lang-btn active">EN</button>
              <span>·</span>
              <button className="lang-btn">PT</button>
              <span>·</span>
              <button className="lang-btn">DA</button>
            </div>
          </div>

          <div className="footer-cols">
            {groups.map((g) => (
              <div className="col" key={g.title}>
                <div className="col-title">{g.title}</div>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <button type="button" onClick={l.action}>{l.label}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copy">© {new Date().getFullYear()} Norra. All rights reserved.</div>
          <div className="payments">
            <span className="pay-pill">Visa</span>
            <span className="pay-pill">Mastercard</span>
            <span className="pay-pill">AmEx</span>
            <span className="pay-pill">Apple Pay</span>
            <span className="pay-pill">PayPal</span>
          </div>
          <div className="legal">
            <button type="button" onClick={() => setInfoModal({ title: 'Privacy', body: <p>We collect only what&apos;s needed to fulfill your order. No marketing tracking.</p> })}>Privacy</button>
            <span>·</span>
            <button type="button" onClick={() => setInfoModal({ title: 'Terms', body: <p>Standard e-commerce terms. Returns within 30 days, lifetime repair, no subscriptions.</p> })}>Terms</button>
            <span>·</span>
            <button type="button" onClick={() => setInfoModal({ title: 'Cookies', body: <p>Essential cookies only. No third-party tracking.</p> })}>Cookies</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
