import { useEffect, useState } from "react";


export default function AdministrarEquipos() {
    const [computadora, setComputadora]= useState([]);

    useEffect(()=>{
      fetch('http://localhost:3000/api/pc/listar')
      .then(res => res.json())
      .then(data => setComputadora(data))
      .catch(err => console.error('No se obtubo datos', err));
    })

  return (
    <>
      <div className="container ">
        <h1>Administrar Equipos</h1>
        <table class="table">
          <thead>
            <tr>
              <th scope="col">Nombre Interno</th>
              <th scope="col">Serial</th>
              <th scope="col">Area de Instalación</th>
              <th scope="col">Estado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {computadora.map( (computadora, index) =>(
            <tr key={index}>
              <td>{computadora.nombreInterno}</td>
              <td>{computadora.serial}</td>
              <td>{computadora.areaInstalacion}</td>
              <td>{computadora.Mantenimiento.estado}</td>
              <td><button className="btn btn-outline-secondary"><i class="bi bi-eye"></i></button></td>
            </tr>
            ))}
          </tbody>
        </table>
      </div>

    </>
  )
}