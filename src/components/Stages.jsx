import Img from './Img.jsx';
import { stages } from '../data.js';

export default function Stages() {
  return (
    <section id="stages" className="section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Stages &amp; Artists</h2>
          <a className="btn btn--outline btn--small" href="#stages">view full lineup</a>
        </div>
        <div className="cards">
          {stages.map((s) => (
            <article className="stage" key={s.name}>
              <div className="media media--stage" style={{ background: s.fallback }}>
                <Img src={s.image} alt={`${s.name} at night`} width="728" height="280" />
                <span className="badge">{s.day}</span>
              </div>
              <div className="stage__body">
                <h3>{s.name}</h3>
                <p className="stage__time">{s.time}</p>
                <p className="stage__lineup">{s.lineup}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
