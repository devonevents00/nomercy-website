import { useEffect, useRef, useState } from 'react';
import Img from './Img.jsx';
import { gallery } from '../data.js';

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal?.();
    if (index === null && d.open) d.close();
  }, [index]);

  const item = index !== null ? gallery[index] : null;

  return (
    <section id="gallery" className="section">
      <div className="container">
        <h2 className="section-title">Gallery</h2>
        <ul className="gallery">
          {gallery.map((g, i) => (
            <li key={g.src}>
              <button
                type="button"
                className="media media--gallery"
                style={{ background: g.fallback }}
                aria-label={`Open image: ${g.alt}`}
                onClick={() => setIndex(i)}
              >
                <Img src={g.src} alt={g.alt} width="736" height="272" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Image viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialogRef.current && setIndex(null)}
      >
        {item && (
          <>
            <img src={item.src} alt={item.alt} />
            <button type="button" className="lightbox__close" onClick={() => setIndex(null)} aria-label="Close image">×</button>
          </>
        )}
      </dialog>
    </section>
  );
}
