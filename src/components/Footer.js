// Footer.js
// Propósito: Define el componente de pie de página de la aplicación.
// Incluye información de contacto y derechos de autor.

import React from 'react'; // Importa la biblioteca React.
import './Footer.css'; // Importa el archivo CSS para estilos específicos del Footer.

/**
 * Función: Footer
 * Qué hace: Renderiza el pie de página con información de la empresa.
 * @returns {JSX.Element} El elemento JSX que representa el pie de página.
 */
function Footer() {
  const currentYear = new Date().getFullYear(); // Obtiene el año actual dinámicamente.

  return (
    // La etiqueta 'footer' semántica es ideal para el pie de página.
    <footer className="footer-servipark">
      {/* Información de derechos de autor */}
      <p className="footer-text">© {currentYear} Parqueadero Servipark</p>
      {/* Información de contacto */}
      <p className="footer-text">
        Dirección: Barrio La Esmeralda - Tocancipá
      </p>
      <p className="footer-text">
        Celular: <a href="tel:3202829223" className="footer-link">3202829223</a>
      </p>
      <p className="footer-text">
        Correo: <a href="mailto:parqueaderoservipark@email.com" className="footer-link">parqueaderoservipark@email.com</a>
      </p>
    
    </footer>
  );
}

// Exporta el componente Footer.
export default Footer;