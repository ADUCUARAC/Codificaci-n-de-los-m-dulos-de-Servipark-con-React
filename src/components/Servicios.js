// Servicios.js
// Propósito: Define el componente que muestra la lista de servicios del parqueadero.
// Recibe los servicios como 'props' desde un componente superior.

import React from 'react'; // Importa la biblioteca React.
import './Servicios.css'; // Importa el archivo CSS para estilos específicos de Servicios.

/**
 * Función: Servicios
 * Qué hace: Renderiza una lista de servicios y sus tarifas.
 * @param {object} props Las propiedades pasadas al componente.
 * @param {Array<object>} props.servicios La lista de objetos de servicios a mostrar.
 * @returns {JSX.Element} El elemento JSX que representa la sección de servicios.
 */
function Servicios({ servicios }) { // Desestructuración de props para acceder directamente a 'servicios'.
  return (
    // Sección para agrupar los servicios ofrecidos.
    <section className="servicios-container">
      <h2 className="servicios-title">Nuestros Servicios</h2>
      {/*
        Comentario en partes complejas:
        Utilizamos 'map' para iterar sobre el array 'servicios' y renderizar
        un 'ServicioItem' (o un div) por cada servicio.
        La prop 'key' es crucial en React al renderizar listas, ayuda a React
        a identificar qué ítems han cambiado, se han añadido o eliminado.
        Debe ser un valor único y estable para cada elemento en la lista.
      */}
      <div className="servicios-list">
        {servicios.map((servicio, index) => (
          <div key={index} className="servicio-card"> {/* 'index' como key es aceptable si la lista no cambia de orden */}
            <h3 className="card-title">{servicio.nombre}</h3>
            <p className="card-detail">Tarifa por hora: ${servicio.tarifaPorHora.toLocaleString('es-CO')}</p>
            <p className="card-detail">Tarifa por día: ${servicio.tarifaPorDia.toLocaleString('es-CO')}</p>
            {/* Puedes añadir más detalles si los servicios los tienen */}
          </div>
        ))}
      </div>
    </section>
  );
}

// Exporta el componente Servicios.
export default Servicios;