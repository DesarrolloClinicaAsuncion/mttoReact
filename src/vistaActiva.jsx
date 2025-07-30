import './vistaActiva.css';
import FormRegistro from './formRegistro.jsx';
import Mantenimientos from './mantenimientos.jsx';
import Equipos from './Equipos.jsx'
import Configuracion from './Configuracion.jsx';    

function VistaActiva({ vista }) {
  return (
    <div id='containerPadre'>
      <div id="vistaActiva" className="container">
        {vista === 'formRegistro' && <FormRegistro />}
        {vista === 'mantenimientos' && <Mantenimientos />}
        {vista === 'equipos' && <Equipos />}
        {vista === 'configuracion' && <Configuracion />}
      </div>
    </div>
  );
}

export default VistaActiva;