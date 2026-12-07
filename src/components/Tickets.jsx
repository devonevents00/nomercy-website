import { useState } from 'react';
import Icon from './Icon.jsx';
import { sendForm } from '../lib/submit.js';
import { ticketTypes } from '../data.js';

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!/^[+()\d\s-]{7,20}$/.test(v.phone.trim())) e.phone = 'Enter a valid phone number.';
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Enter a valid e-mail address.';
  if (!v.ticket) e.ticket = 'Select a ticket type.';
  return e;
}

export default function Tickets() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  async function onSubmit(ev) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const v = Object.fromEntries(new FormData(form));
    if (v.company) return; // honeypot – bots only
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ state: 'error', msg: 'Please fix the highlighted fields.' });
      return;
    }
    setStatus({ state: 'sending', msg: 'Sending your order…' });
    try {
      const data = { name: v.name.trim(), phone: v.phone.trim(), email: v.email.trim(), ticket: v.ticket };
      const result = await sendForm('ticket', data);
      setStatus({
        state: 'success',
        msg: result === 'sent'
          ? 'Order received! We will contact you shortly to confirm.'
          : 'Your e-mail app should open with the order – press send to finish.',
      });
      form.reset();
    } catch {
      setStatus({ state: 'error', msg: 'Something went wrong. Please try again or e-mail us.' });
    }
  }

  const field = (name, label, type, autoComplete) => (
    <div className="field">
      <label className="sr-only" htmlFor={`f-${name}`}>{label}</label>
      <input
        id={`f-${name}`}
        name={name}
        type={type}
        placeholder={label}
        autoComplete={autoComplete}
        aria-invalid={errors[name] ? 'true' : undefined}
        aria-describedby={errors[name] ? `e-${name}` : undefined}
      />
      {errors[name] && <p className="field__error" id={`e-${name}`}>{errors[name]}</p>}
    </div>
  );

  return (
    <section id="tickets" className="section">
      <div className="container">
        <h2 className="section-title">Tickets order form</h2>
        <form className="order" onSubmit={onSubmit} noValidate>
          <div className="order__row">
            {field('name', 'Full name', 'text', 'name')}
            {field('phone', 'Phone number', 'tel', 'tel')}
            {field('email', 'E-mail address', 'email', 'email')}
          </div>
          <div className="field">
            <label className="sr-only" htmlFor="f-ticket">Ticket type</label>
            <div className="select">
              <select
                id="f-ticket"
                name="ticket"
                defaultValue=""
                aria-invalid={errors.ticket ? 'true' : undefined}
                aria-describedby={errors.ticket ? 'e-ticket' : undefined}
              >
                <option value="" disabled>Select ticket type</option>
                {ticketTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <Icon name="chevron-down" size={22} />
            </div>
            {errors.ticket && <p className="field__error" id="e-ticket">{errors.ticket}</p>}
          </div>
          <input className="hp" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn btn--submit" type="submit" disabled={status.state === 'sending'}>
            <Icon name="ticket" size={18} />Submit order
          </button>
          <p className={`status status--${status.state}`} role="status" aria-live="polite">{status.msg}</p>
        </form>
      </div>
    </section>
  );
}
