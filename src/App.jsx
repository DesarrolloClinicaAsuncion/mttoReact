import { useState } from 'react'
import './App.css'
import BarraLateral from './barraLat.jsx'
import VistaActiva from './vistaActiva.jsx'

function App() {
  const [vista, setVista] = useState('formRegistro')

  return (
    <>
      <nav className="navbar navbar-expand-lg">
  <a className="navbar-brand" href="#">Clinica la Asuncion</a>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>

  <div className="collapse navbar-collapse" id="navbarSupportedContent">
    <ul className="navbar-nav mr-auto">
      <li className="nav-item active">
        <a className="nav-link" href="#">Equipos<span className="sr-only">(current)</span></a>
      </li>
      <li className="nav-item">
        <a className="nav-link" href="#">Mantenimiento</a>
      </li>
    </ul>
    <form className="form-inline d-flex my-2 my-lg-0">
      <input
        className="form-control mr-2"
        type="search"
        placeholder="Buscar por ID"
        aria-label="Search"
      />
      <button
        className="btn btn-light m-2 my-sm-0"
        type="submit"
      >
        Buscar 
      </button>
    </form>
  </div>
</nav>
<div style={{ display: 'flex' }}>
      <BarraLateral onSeleccionarVista={setVista} />
      <VistaActiva vista={vista} />
    </div>
    </>
  )
}

export default App
