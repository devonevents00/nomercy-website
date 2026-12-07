import Img from './Img.jsx';
import Icon from './Icon.jsx';
import { event } from '../data.js';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label={`${event.name} ${event.subtitle}`}>
      <div className="hero__media">
        <Img src="/images/hero.webp" width="1920" height="960" priority />
      </div>
      <div className="hero__shade" />
      <div className="container hero__content">
        <p className="hero__tag">{event.tagline}</p>
        <h1 className="hero__title">{event.name}</h1>
        <p className="hero__sub">{event.subtitle}</p>
        <ul className="hero__meta">
          <li><Icon name="pin" size={16} />{event.location}</li>
          <li><Icon name="calendar" size={16} />{event.dates}</li>
        </ul>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#tickets"><Icon name="ticket" size={18} />buy tickets</a>
          <a className="btn btn--outline" href="#stages">view lineup</a>
        </div>
      </div>
    </section>
  );
}
