import { useState } from 'react';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import { sendForm } from '../lib/submit.js';
import { footerLinks } from '../data.js';

function Newsletter() {
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  async function onSubmit(ev) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const email = new FormData(form).get('email')?.toString().trim() || '';
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setStatus({ state: 'error', msg: 'Enter a valid e-mail address.' });
      return;
    }
    setStatus({ state: 'sending', msg: 'Subscribing…' });
    try {
      const result = await sendForm('newsletter', { email });
      setStatus({ state: 'success', msg: result === 'sent' ? 'You are on the list!' : 'Your e-mail app should open – press send to finish.' });
      form.reset();
    } catch {
      setStatus({ state: 'error', msg: 'Something went wrong. Please try again.' });
    }
  }

  return (
    <form className="newsletter" onSubmit={onSubmit} noValidate>
      <label className="sr-only" htmlFor="news-email">E-mail address</label>
      <input id="news-email" name="email" type="email" placeholder="Enter your e-mail" autoComplete="email" />
      <button type="submit" className="btn-square" aria-label="Subscribe" disabled={status.state === 'sending'}>
        <Icon name="arrow-right" size={24} />
      </button>
      <p className={`status status--${status.state}`} role="status" aria-live="polite">{status.msg}</p>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p>Three days of music.<br />A life time of memories.</p>
          </div>
          <div>
            <h2 className="footer__title">Links</h2>
            <div className="footer__links">
              {footerLinks.map((group, i) => (
                <ul key={i}>
                  {group.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
                </ul>
              ))}
            </div>
          </div>
          <div>
            <h2 className="footer__title">Newsletter</h2>
            <p className="footer__text">Get the latest updates and offers.</p>
            <Newsletter />
          </div>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} No Mercy Open Air Festival. All rights reserved.</p>
      </div>
    </footer>
  );
}
