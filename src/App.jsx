import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Stages from './components/Stages.jsx';
import LocationMap from './components/LocationMap.jsx';
import Gallery from './components/Gallery.jsx';
import Visitors from './components/Visitors.jsx';
import Tickets from './components/Tickets.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { useActiveSection } from './hooks.js';
import { sectionIds } from './data.js';

const Band = () => <div className="band" aria-hidden="true" />;

export default function App() {
  const active = useActiveSection(sectionIds);
  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <Nav active={active} />
      <main>
        <Hero />
        <Band />
        <About />
        <Band />
        <Stages />
        <Band />
        <LocationMap />
        <Band />
        <Gallery />
        <Band />
        <Visitors />
        <Band />
        <Tickets />
        <Band />
        <Contact />
        <Band />
      </main>
      <Footer />
    </>
  );
}
