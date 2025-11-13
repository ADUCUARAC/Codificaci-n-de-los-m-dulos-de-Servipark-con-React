// Header.js
// Propósito: Define el componente de encabezado de la aplicación.
// Incluye el logo del parqueadero y los enlaces de navegación principales.

import React from 'react'; // Importa la biblioteca React para crear componentes.
import './Header.css'; // Importa el archivo CSS para estilos específicos del Header.

/**
 * Función: Header
 * Qué hace: Renderiza el encabezado de la aplicación.
 * @returns {JSX.Element} El elemento JSX que representa el encabezado.
 */
function Header() {
  return (
    // La etiqueta 'header' semántica es ideal para el encabezado de la página.
    <header className="header-servipark">
      {/* Sección para el logo y nombre del parqueadero */}
      <div className="header-logo-container">
        {/*
          
        */}
        <img src="/LogoServiPark.png" alt="Logo Servipark" className="header-logo" />
        <h1 className="header-title">Parqueadero Servipark</h1>
        <p className="header-subtitle">El lugar perfecto para tu vehículo</p>
      </div>

      {/* Sección para los botones de navegación */}
      <nav className="header-nav">
        {/*
          Comentario en partes complejas:
          Los 'button' simulan enlaces de navegación. 
        */}
        <button className="nav-button">Inicio</button>
        <button className="nav-button">Servicios</button>
        <button className="nav-button">Registro</button>
      </nav>
    </header>
  );
}

// Exporta el componente Header para que pueda ser usado en otros archivos.
export default Header;