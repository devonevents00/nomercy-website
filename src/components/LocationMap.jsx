import Img from './Img.jsx';
import Icon from './Icon.jsx';
import { mapData } from '../data.js';

export default function LocationMap() {
  return (
    <section id="map" className="section section--tint">
      <div className="container">
        <h2 className="section-title">Location map</h2>
        <div className="map">
          <ul className="map__legend">
            {mapData.legend.map((l) => (
              <li key={l.label}><Icon name={l.icon} size={22} />{l.label}</li>
            ))}
          </ul>
          <div className="map__canvas">
            <Img src={mapData.image} alt="Festival grounds map" width="1760" height="600" />
            {mapData.pins.map((p) => (
              <span
                key={p.label}
                className="pin"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                role="img"
                aria-label={p.label}
                title={p.label}
              >
                <Icon name={p.icon} size={16} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
