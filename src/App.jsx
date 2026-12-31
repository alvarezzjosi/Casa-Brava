import { Navigate, Routes, Route, useLocation } from 'react-router';

import Navbar from './components/Navbar/Navbar';
import Inicio from './pages/Inicio/Inicio';
import Favoritos from './pages/Favoritos/Favoritos';
import Producto from './pages/Producto/Producto';
import Carrito from './pages/Carrito/Carrito';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import Footer from './components/Footer/Footer';
import Tienda from './pages/Tienda/Tienda';
import AnnouncementBar from './components/AnnouncementBar/AnnouncementBar';
import Nosotros from './pages/Nosotros/Nosotros';
import Contacto from './pages/Contacto/Contacto'
import PreguntasFrecuentes from './pages/PreguntasFrecuentes/PreguntasFrecuentes';
import PoliticasDeCompra from './pages/PoliticasDeCompra/PoliticasDeCompra';


import styles from './App.module.css';

function App() {
  const location = useLocation();
  const isStorePage = location.pathname === '/tienda' || location.pathname.includes("/producto/")

  return (
    <div className={styles.app}>
        <ScrollToTop />

        {isStorePage && <AnnouncementBar />}

        <Navbar />

        <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/tienda" element={<Tienda />} />
            <Route path="/favoritos" element={<Favoritos />} />
            <Route path="/producto/:id" element={<Producto />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/contacto" element={<Contacto />}/>
            <Route path="/preguntas-frecuentes" element={<PreguntasFrecuentes />}/>
            <Route path="/politicas" element={<PoliticasDeCompra />}/>
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Footer />
    </div>
);
}

export default App;
