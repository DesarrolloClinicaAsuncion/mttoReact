function FormRegistro() {

  return (

    <>
      <div id="vistaActiva" className="container">
        <h2>Registrar Equipo</h2>
        <form>
          <div className="form-row">
            <div className="form-group col-md-6">
              <label htmlFor="inputEmail4">Nombre del Equipo</label>
              <input type="text" className="form-control" id="inputEmail4" placeholder="Nombre del Equipo" />
            </div>
            <div className="form-group col-md-6">
              <label htmlFor="inputEmail4">Numero de Serie</label>
              <input type="text" className="form-control" id="inputEmail4" placeholder="Numero de Serie" />
            </div>
            <div className="form-group col-md-6">
              <label htmlFor="inputEmail4">Modelo</label>
              <input type="text" className="form-control" id="inputPassword4" placeholder="Modelo" />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="inputAddress"></label>
            <input type="text" className="form-control" id="inputAddress" placeholder="tipo de PC" />
          </div>
          <div className="form-group">
            <label htmlFor="inputAddress2">Fecha de Compra</label>
            <input type="date" className="form-control" id="inputAddress2" placeholder="Fecha" />
          </div>
          <div className="form-group col-md-4">
            <label htmlFor="inputState">Sistema Operativo</label>
            <select id="inputState" className="form-control" defaultValue="Choose...">
              <option>windows 10</option>
              <option>windows 11</option>
              <option>windows 8</option>
              <option>Mac OS</option>
            </select>
          </div>
          <div className="form-row">
            <div className="form-group col-md-6">
              <label htmlFor="inputCity">Lugar de instalacion</label>
              <input type="text" className="form-control" id="inputCity" />
            </div>
            <div className="form-group col-md-4">
              <label htmlFor="inputState">Procesador</label>
              <select id="inputState" className="form-control" defaultValue="Choose...">
                <option>AMD</option>
                <option>INTEL</option>
              </select>
            </div>
            <div className="form-group col-md-4">
              <label htmlFor="inputState">Tipo de Ram</label>
              <select id="inputState" className="form-control" defaultValue="Choose...">
                <option>DDR3</option>
                <option>DDR4</option>
                <option>DDR5</option>
              </select>
            </div>
            <div className="form-group col-md-2">
              <label htmlFor="inputZip">Usuario</label>
              <input type="text" className="form-control" id="inputZip" />
            </div>
          </div>
          <div className="form-group">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="gridCheck" />
              <label className="form-check-label" htmlFor="gridCheck">
                Check me out
              </label>
            </div>
          </div>
          <button type="submit" className="btn btn-primary">Guardar</button>
        </form>
      </div>
    </>

  )
}

export default FormRegistro;