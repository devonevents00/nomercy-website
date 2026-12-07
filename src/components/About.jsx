import Img from './Img.jsx';
import Icon from './Icon.jsx';
import { about } from '../data.js';

export default function About() {
  return (
    <section id="about" className="section section--tint">
      <div className="container">
        <h2 className="section-title">About the festival</h2>
        <div className="about">
          <div className="about__text">
            <p className="about__lead">{about.lead}</p>
            <p>{about.text}</p>
          </div>
          <div className="media media--about">
            <Img src={about.image} alt="Festival crowd with hands in the air" width="900" height="460" />
          </div>
        </div>
        <ul className="stats">
          {about.stats.map((s) => (
            <li className="stat" key={s.label}>
              <Icon name={s.icon} size={40} />
              <div>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
