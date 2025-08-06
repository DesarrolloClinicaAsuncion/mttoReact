import { useState } from "react";

export default function RegistrarEquipos() {
  const [nombreInterno, setNombreInterno] = useState('');
  const [serial, setSerial] = useState('');
  const [areaInstalacion, setAreaInstalacion] = useState('');
  const [monitor, setMonitor] = useState('');
  const [mouse, setMouse] = useState('');
  const [teclado, setTeclado] = useState('');
  const [diademas, setAudifonos] = useState('');
  const [procesador, setProcesador] = useState('');
  const [ram, setRam] = useState('');
  const [tarjetaVideo, setVideo] = useState('');
  const [almacenamiento, setAlmacenamiento] = useState('');
  const [fechaIngreso, setFechaIngreso] = useState('');
  const [fechaMantenimiento, setFechaMantenimiento] = useState('');
  const [estado, setEstado] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3000/api/pc/crear', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombreInterno,
          serial,
          areaInstalacion,
          perifericos: {
            mouse,
            teclado,
            monitor,
            diademas
          },
          configuracion: {
            procesador,
            ram,
            tarjetaVideo,
            almacenamiento
          },
          mantenimiento: {
            fechaIngreso,
            fechaMantenimiento,
            estado
          }
        })

      });

      if (res.ok) {
        alert('Equipo registrado exitosamente');
        setNombreInterno('');
        setSerial('');
        setAreaInstalacion('');
        setMonitor('');
        setMouse('');
        setTeclado('');
        setAudifonos('');
        setProcesador('');
        setRam('');
        setVideo('');
        setAlmacenamiento('');
        setFechaIngreso('');
        setFechaMantenimiento('');
        setEstado('');
      } else {
        alert('Error al registrar el equipo');
      }
    } catch (error) {
      alert('Error de conexión con el servidor');
    }
  };

  return (
    <div className="container">
      <h2 className="text-center my-4">Registrar Equipos</h2>
      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          {/* Datos del equipo */}
          <div className="col-md-6">
            <div className="card shadow-sm border-0 p-4">
              <h4 className="mb-3 text-primary">Datos del Equipo</h4>
              <input type="text" className="form-control mb-2" placeholder="Nombre Interno"
                value={nombreInterno} onChange={(e) => setNombreInterno(e.target.value)} />
              <input type="text" className="form-control mb-2" placeholder="Serial"
                value={serial} onChange={(e) => setSerial(e.target.value)} />
              <input type="text" className="form-control mb-2" placeholder="Área de Instalación"
                value={areaInstalacion} onChange={(e) => setAreaInstalacion(e.target.value)} />
            </div>
          </div>

          {/* Periféricos */}
          <div className="col-md-6">
            <div className="card shadow-sm border-0 p-4">
              <h4 className="mb-3 text-primary">Periféricos</h4>
              <input type="text" className="form-control mb-2" placeholder="Monitor"
                value={monitor} onChange={(e) => setMonitor(e.target.value)} />
              <input type="text" className="form-control mb-2" placeholder="Teclado"
                value={teclado} onChange={(e) => setTeclado(e.target.value)} />
              <input type="text" className="form-control mb-2" placeholder="Mouse"
                value={mouse} onChange={(e) => setMouse(e.target.value)} />
              <input type="text" className="form-control mb-2" placeholder="Audífonos"
                value={diademas} onChange={(e) => setAudifonos(e.target.value)} />
            </div>
          </div>

          {/* Configuración */}
          <div className="col-md-6">
            <div className="card shadow-sm border-0 p-4">
              <h4 className="mb-3 text-primary">Configuración</h4>
              <input type="text" className="form-control mb-2" placeholder="Procesador"
                value={procesador} onChange={(e) => setProcesador(e.target.value)} />
              <input type="text" className="form-control mb-2" placeholder="RAM"
                value={ram} onChange={(e) => setRam(e.target.value)} />
              <input type="text" className="form-control mb-2" placeholder="Tarjeta de Video"
                value={tarjetaVideo} onChange={(e) => setVideo(e.target.value)} />
              <input type="text" className="form-control mb-2" placeholder="Almacenamiento"
                value={almacenamiento} onChange={(e) => setAlmacenamiento(e.target.value)} />
            </div>
          </div>

          {/* Mantenimiento */}
          <div className="col-md-6">
            <div className="card shadow-sm border-0 p-4">
              <h4 className="mb-3 text-primary">Datos de Mantenimiento</h4>
              <label htmlFor="">Fecha de ingreso</label>
              <input type="date" className="form-control mb-2" placeholder="Fecha de Ingreso"
                value={fechaIngreso} onChange={(e) => setFechaIngreso(e.target.value)} />
                <label htmlFor="">Fecha de Mantenimiento</label>
              <input type="date" className="form-control mb-2" placeholder="Fecha de Mantenimiento"
                value={fechaMantenimiento} onChange={(e) => setFechaMantenimiento(e.target.value)} />
              <input type="text" className="form-control mb-2" placeholder="Estado"
                value={estado} onChange={(e) => setEstado(e.target.value)} />
            </div>
          </div>
        </div>
        <div className="text-center mt-4">
          <button type="submit" className="btn btn-primary">Enviar</button>
        </div>
      </form>
    </div>
  );
}
