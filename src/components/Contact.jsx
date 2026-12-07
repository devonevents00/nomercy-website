import Icon from './Icon.jsx';
import { event, socials } from '../data.js';

export default function Contact() {
  return (
    <section id="contact" className="section section--tint">
      <div className="container">
        <h2 className="section-title">Contact &amp; Socials</h2>
        <div className="contact">
          <a className="contact__card" href={`mailto:${event.email}`}><Icon name="mail" size={30} /><span>{event.email}</span></a>
          <a className="contact__card" href={`tel:${event.phoneHref}`}><Icon name="phone" size={30} /><span>{event.phone}</span></a>
        </div>
        <ul className="socials">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <Icon name={s.icon} size={26} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
