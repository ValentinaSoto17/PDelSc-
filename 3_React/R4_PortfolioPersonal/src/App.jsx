// src/App.jsx
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import SobreMi from './sections/SobreMi';
import Habilidades from './sections/Habilidades';
import Proyectos from './sections/Proyectos';
import Educacion from './sections/Educacion';
import Contacto from './sections/Contacto';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SobreMi />
        <Habilidades />
        <Proyectos />
        <Educacion />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}

export default App;