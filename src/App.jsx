import React, { useState } from 'react';
import Login from './Login';
import RegistrarEquipos from './RegistrarEquipos';
import AdministrarEquipos from './AdministrarEquipos';
import Configuracion from './Configuracion';
import NavBar from './NavBar';

function App() {
  const [autenticado, setAutenticado] = useState(false);
  const [vista, setVista] = useState('registrar'); // vista por defecto

  const renderVista = () => {
    switch (vista) {
      case 'registrar':
        return <RegistrarEquipos />;
      case 'administrar':
        return <AdministrarEquipos />;
      case 'configuracion':
        return <Configuracion />;
      default:
        return <div>Selecciona una opción del menú</div>;
    }
  };

  // Si no ha iniciado sesión, mostramos el login
  if (!autenticado) {
    return <Login onLoginExitoso={() => setAutenticado(true)} />;
  }

  // Si ya inició sesión, mostramos el menú y vistas
  return (
    <>
      <NavBar/>

    <div className="d-flex m-2">
      <div
        className="container border p-2 w-25"
        style={{ display: 'flex', flexDirection: 'column', height:'100vh' }}
      >
        <button className="btn btn-primary m-2" onClick={() => setVista('registrar')}>
          Registrar Equipos
        </button>
        <button className="btn btn-primary m-2" onClick={() => setVista('administrar')}>
          Administrar Equipos
        </button>
        <button className="btn btn-primary m-2" onClick={() => setVista('configuracion')}>
          Configuración
        </button>
      </div>

      <div className="container border p-4 m-3 flex-grow-1 scroll" style={{ height: '100vh', overflowY: 'auto' }}>
        {renderVista()}
      </div>
    </div>
    </>
    
  );
}

export default App;
