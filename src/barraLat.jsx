import { useState } from "react";
import "./barraLat.css";    

function BarraLateral({ onSeleccionarVista, vistaActiva }) {
  return (
    <div className="form-inline d-flex flex-column align-items-start" id="barraLateral">
      <button
        className={`m-2${vistaActiva === 'formRegistro' ? ' activo' : ''}`}
        onClick={() => onSeleccionarVista('formRegistro')}
      >
        Registrar Equipos
      </button>
      <button
        className={`m-2${vistaActiva === 'mantenimientos' ? ' activo' : ''}`}
        onClick={() => onSeleccionarVista('mantenimientos')}
      >
        Mantenimientos
      </button>
      <button
        className={`m-2${vistaActiva === 'equipos' ? ' activo' : ''}`}
        onClick={() => onSeleccionarVista('equipos')}
      >
        Equipos
      </button>
      <button
        className={`m-2${vistaActiva === 'configuracion' ? ' activo' : ''}`}
        onClick={() => onSeleccionarVista('configuracion')}
      >
        Configuracion
      </button>
    </div>
  )
}

export default BarraLateral;