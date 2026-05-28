import './Craft.css';

export default function Craft() {
  return (
    <section className="craft" id="craft">
      <div className="container craft-grid">
        <div className="craft-image reveal">
          <img
            src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=900&q=80&auto=format"
            alt="A craftsperson hand-stitching leather in the Norra workshop"
            loading="eager"
          />
          <div className="image-caption">No. 02 — The workshop, Tuscany</div>
        </div>

        <div className="craft-text">
          <div className="eyebrow reveal">Made by hand</div>
          <h2 className="display-title reveal craft-title">
            One bag.<br />
            <em>Forty hours.</em>
          </h2>
          <p className="craft-lead reveal">
            Every Aurel is made by one of the five craftspeople in our small
            workshop outside Florence. From cutting to burnishing, it takes
            forty hours of patient handwork to finish a single bag.
          </p>
          <p className="craft-body reveal">
            We don&apos;t do drops, hype, or seasons. We make the same
            bags, the same way, for as long as people want to carry them.
            The leather comes from a single tannery we&apos;ve worked with
            since 2019. The brass is from a foundry in Brescia. The
            stitching is waxed cotton, by hand, every time.
          </p>

          <a href="#" className="craft-link reveal" onClick={(e) => e.preventDefault()}>
            <span>Read the full story</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
