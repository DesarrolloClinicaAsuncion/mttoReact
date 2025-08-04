import { useState } from 'react';
import Navbar from './Navbar';
import BarraLateral from './barraLat';
import VistaActiva from './vistaActiva';
import Login from './Login';

function App() {
  const [vista, setVista] = useState('formRegistro');
  const [autenticado, setAutenticado] = useState(false);

  if (!autenticado) {
    return <Login onLoginExitoso={() => setAutenticado(true)} />;
  }

  return (
    <>
      <Navbar />
      <div style={{ display: 'flex' }}>
        <BarraLateral onSeleccionarVista={setVista} />
        <VistaActiva vista={vista} />
      </div>
    </>
  );
}
export default App;
