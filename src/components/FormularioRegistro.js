// FormularioRegistro.js
// Propósito: Define el componente del formulario para registrar vehículos.
// Permite al usuario ingresar los datos de su vehículo y propietario.

import React, { useState } from 'react'; // Importa React y el hook useState para manejar el estado.
import './FormularioRegistro.css'; // Importa el archivo CSS para estilos del formulario.

/**
 * Función: FormularioRegistro
 * Qué hace: Renderiza el formulario de registro de vehículos y gestiona su estado.
 * @returns {JSX.Element} El elemento JSX que representa el formulario.
 */
function FormularioRegistro() {
  // Estado del componente para cada campo del formulario.
  // Utiliza el hook 'useState' para declarar variables de estado.
  // [valorActual, funcionParaActualizarValor] = useState(valorInicial);
  const [nombrePropietario, setNombrePropietario] = useState('');
  const [tipoVehiculo, setTipoVehiculo] = useState('');
  const [placaVehiculo, setPlacaVehiculo] = useState('');
  const [numeroTelefono, setNumeroTelefono] = useState('');
  const [numeroTicket, setNumeroTicket] = useState('');

  /**
   * Función: handleSubmit
   * Qué hace: Se ejecuta cuando el formulario es enviado.
   * Evita el comportamiento por defecto del formulario (recargar la página)
   * y muestra los datos ingresados en la consola.
   * @param {Event} event El evento de envío del formulario.
   */
  const handleSubmit = (event) => {
    event.preventDefault(); // Evita que la página se recargue al enviar el formulario.

    // Comentario en partes complejas:
    // Aquí se podrían enviar los datos a una API, guardarlos en una base de datos, etc.
    // Por ahora, solo los mostraremos en la consola para depuración.
    console.log('Datos del formulario enviados:', {
      nombrePropietario,
      tipoVehiculo,
      placaVehiculo,
      numeroTelefono,
      numeroTicket,
    });

    // Opcional: Limpiar el formulario después del envío.
    setNombrePropietario('');
    setTipoVehiculo('');
    setPlacaVehiculo('');
    setNumeroTelefono('');
    setNumeroTicket('');
    alert('Vehículo registrado con éxito (simulado)!');
  };

  return (
    // La etiqueta 'section' agrupa contenido temático, adecuado para un formulario.
    <section className="registro-container">
      <h2 className="registro-title">Registro formulario Servipark</h2>
      {/* El atributo 'onSubmit' llama a nuestra función 'handleSubmit' al enviar. */}
      <form className="registro-form" onSubmit={handleSubmit}>
        {/* Grupo para el nombre del propietario */}
        <div className="form-group">
          <label htmlFor="nombrePropietario">Nombre del propietario:</label>
          <input
            type="text"
            id="nombrePropietario"
            className="form-input"
            value={nombrePropietario} // El valor del input está controlado por el estado.
            onChange={(e) => setNombrePropietario(e.target.value)} // Actualiza el estado al cambiar el input.
            required // Campo obligatorio.
          />
        </div>

        {/* Grupo para el tipo de vehículo (usando select) */}
        <div className="form-group">
          <label htmlFor="tipoVehiculo">Tipo de vehículo:</label>
          <select
            id="tipoVehiculo"
            className="form-select"
            value={tipoVehiculo}
            onChange={(e) => setTipoVehiculo(e.target.value)}
            required
          >
            <option value="">Seleccione una opción</option>
            <option value="bicicleta">Bicicleta</option>
            <option value="moto">Moto</option>
            <option value="carro">Carro</option>
          </select>
        </div>

        {/* Grupo para la placa del vehículo */}
        <div className="form-group">
          <label htmlFor="placaVehiculo">Placa del vehículo:</label>
          <input
            type="text"
            id="placaVehiculo"
            className="form-input"
            value={placaVehiculo}
            onChange={(e) => setPlacaVehiculo(e.target.value)}
            required
          />
        </div>

        {/* Grupo para el número de teléfono */}
        <div className="form-group">
          <label htmlFor="numeroTelefono">Número de teléfono:</label>
          <input
            type="tel" // Tipo 'tel' es semánticamente correcto para teléfonos.
            id="numeroTelefono"
            className="form-input"
            value={numeroTelefono}
            onChange={(e) => setNumeroTelefono(e.target.value)}
            placeholder="Ej: 3001234567"
            required
          />
        </div>

        {/* Grupo para el número de ticket */}
        <div className="form-group">
          <label htmlFor="numeroTicket">Número de ticket:</label>
          <input
            type="text"
            id="numeroTicket"
            className="form-input"
            value={numeroTicket}
            onChange={(e) => setNumeroTicket(e.target.value)}
            placeholder="Ej: J0B964"
            required
          />
        </div>

        {/* Botón para enviar el formulario */}
        <button type="submit" className="submit-button">
          Registrar Vehículo
        </button>
      </form>
    </section>
  );
}

// Exporta el componente FormularioRegistro.
export default FormularioRegistro;