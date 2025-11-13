// App.js
// Propósito: Define el componente principal de la aplicación.
// Importa y ensambla todos los demás componentes (Header, FormularioRegistro, Servicios, Footer).
// También gestiona los datos de los servicios que se pasan al componente Servicios.

import React from 'react'; // Importa la biblioteca React.
import './App.css'; // Importa los estilos globales de la aplicación.

// Importación de los componentes que hemos creado.
// Estructura: import NombreComponente from './ruta/al/componente';
import Header from './components/Header';
import FormularioRegistro from './components/FormularioRegistro';
import Servicios from './components/Servicios';
import Footer from './components/Footer';

/**
 * Función: App
 * Qué hace: Es el componente raíz que organiza y muestra la interfaz principal.
 * Contiene los datos de los servicios y los pasa al componente Servicios.
 * @returns {JSX.Element} El elemento JSX que representa toda la aplicación.
 */
function App() {
  // Definición de los datos de los servicios del parqueadero.
  // Este array de objetos simula datos que en una aplicación real podrían venir de una API.
  const serviciosServiPark = [
    { nombre: "Parqueadero de Bicicletas", tarifaPorHora: 1000, tarifaPorDia: 8000 },
    { nombre: "Parqueadero de Motos", tarifaPorHora: 2000, tarifaPorDia: 15000 },
    { nombre: "Parqueadero de Carros", tarifaPorHora: 3000, tarifaPorDia: 25000 },
  ];

  return (
    // Un 'div' es un contenedor común para agrupar elementos en React.
    // 'className' se usa en React en lugar de 'class' para evitar conflictos con palabras reservadas de JS.
    <div className="App">
      {/*
        Comentario en partes complejas:
        Renderizamos el componente Header. No necesita props por ahora.
      */}
      <Header />

      <main className="main-content">
        {/*
          Renderizamos el componente FormularioRegistro. No necesita props por ahora.
          Este formulario gestionará su propio estado interno.
        */}
        <FormularioRegistro />

        {/*
          Renderizamos el componente Servicios.
          Le pasamos el array 'serviciosServiPark' como una prop llamada 'servicios'.
          El nombre de la prop (servicios={...}) es lo que el componente hijo espera.
        */}
        <Servicios servicios={serviciosServiPark} />
      </main>

      {/* Renderizamos el componente Footer. No necesita props por ahora. */}
      <Footer />
    </div>
  );
}

// Exporta el componente App como la exportación por defecto.
export default App;