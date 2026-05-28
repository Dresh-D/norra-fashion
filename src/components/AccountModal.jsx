import { useState } from 'react';
import { useStore } from '../context/StoreContext.jsx';
import Modal from './Modal.jsx';

export default function AccountModal() {
  const { accountOpen, setAccountOpen } = useStore();
  const [mode, setMode] = useState('signin'); // 'signin' | 'create'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    console.log(mode.toUpperCase(), form);
    setSent(true);
    setTimeout(() => { setSent(false); setAccountOpen(false); setForm({ name: '', email: '', password: '' }); }, 1800);
  };

  if (sent) {
    return (
      <Modal open={accountOpen} onClose={() => setAccountOpen(false)} title={mode === 'signin' ? 'Signed in' : 'Welcome'} size="sm">
        <div className="account-success">
          <div className="success-mark">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p>
            {mode === 'signin'
              ? 'Redirecting you to your account…'
              : 'Account created. Check your email to verify.'}
          </p>
        </div>
        <style>{`
          .account-success { text-align: center; padding: 12px 0; }
          .success-mark {
            width: 56px; height: 56px;
            margin: 0 auto 16px;
            border-radius: 50%;
            background: var(--text);
            color: var(--bg);
            display: grid; place-items: center;
          }
          .account-success p {
            font-family: var(--font-serif);
            font-style: italic;
            font-size: 1.1rem;
            color: var(--text-dim);
          }
        `}</style>
      </Modal>
    );
  }

  return (
    <Modal
      open={accountOpen}
      onClose={() => setAccountOpen(false)}
      title={mode === 'signin' ? 'Sign in to Norra' : 'Create an account'}
      size="sm"
    >
      <form className="modal-form" onSubmit={onSubmit}>
        {mode === 'create' && (
          <div className="field">
            <label>Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
            />
          </div>
        )}
        <div className="field">
          <label>Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@email.com"
          />
        </div>
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          {mode === 'signin' ? 'Sign in' : 'Create account'}
        </button>

        <p className="account-toggle">
          {mode === 'signin' ? (
            <>New to Norra?{' '}
              <button type="button" onClick={() => setMode('create')}>Create an account</button>
            </>
          ) : (
            <>Already have an account?{' '}
              <button type="button" onClick={() => setMode('signin')}>Sign in</button>
            </>
          )}
        </p>
      </form>

      <style>{`
        .account-toggle {
          text-align: center;
          font-size: 13px;
          color: var(--text-mute);
          margin-top: 8px;
        }
        .account-toggle button {
          color: var(--accent);
          text-decoration: underline;
          text-underline-offset: 3px;
          background: none;
          border: none;
          font-family: inherit;
          font-size: inherit;
          cursor: pointer;
        }
      `}</style>
    </Modal>
  );
}
