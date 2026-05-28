import { useState } from 'react';
import './Newsletter.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    console.log('NEWSLETTER →', email);
    setSent(true);
    setTimeout(() => { setSent(false); setEmail(''); }, 5000);
  };

  return (
    <section className="newsletter" id="newsletter">
      <div className="container newsletter-wrap">
        <div className="newsletter-eyebrow">Letters from Norra</div>
        <h2 className="newsletter-title">
          New work, <em>delivered slowly.</em>
        </h2>
        <p className="newsletter-sub">
          A short note four times a year — when something new joins the
          collection, and not a moment more often.
        </p>

        <form className="newsletter-form" onSubmit={onSubmit}>
          {sent ? (
            <div className="newsletter-success">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Thank you. Watch your inbox.</span>
            </div>
          ) : (
            <>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                aria-label="Email"
              />
              <button type="submit" className="newsletter-submit">
                Subscribe
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </>
          )}
        </form>

        <p className="newsletter-foot">
          No spam. Unsubscribe in one click. Read our{' '}
          <a href="#" onClick={(e) => e.preventDefault()}>privacy policy</a>.
        </p>
      </div>
    </section>
  );
}
