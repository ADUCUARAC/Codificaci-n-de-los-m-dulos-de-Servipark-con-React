// IMPORTACIONES
import PropTypes from 'prop-types';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Renderiza la app dentro del div con id="root"
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/** Header muestra el nombre y slogan del parqueadero (props reutilizables).
También contiene la barra de navegación del sitio. */
function Header({ nombre, slogan }) {
  return (
    <header className="header">
      <div className="header-top">
        {/* Uso de props: permite cambiar el texto fácilmente desde App.jsx */}
        <div className="logo">{nombre}</div>
        <div className="slogan">{slogan}</div>
      </div>

      {/* Navegación */}
      <nav className="nav">
        <ul>
          <li><a href="#inicio" onClick={(e)=>e.preventDefault()}>Inicio</a></li>
          <li><a href="#servicios" onClick={(e)=>e.preventDefault()}>Servicios</a></li>
          <li><a href="#registro" onClick={(e)=>e.preventDefault()}>Registro</a></li>
        </ul>
      </nav>
    </header>
  );
}

// PropTypes: documentación de los props esperados
Header.propTypes = {
  nombre: PropTypes.string.isRequired, // nombre del parqueadero
  slogan: PropTypes.string.isRequired, // slogan del parqueadero
};

export default Header;
