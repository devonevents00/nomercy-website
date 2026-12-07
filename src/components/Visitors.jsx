import Icon from './Icon.jsx';
import { visitorInfo } from '../data.js';

export default function Visitors() {
  return (
    <section id="visitors" className="section section--tint">
      <div className="container">
        <h2 className="section-title">Visitors info</h2>
        <div className="cards">
          {visitorInfo.map((v) => (
            <article className="info" key={v.title}>
              <Icon name={v.icon} size={36} />
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
