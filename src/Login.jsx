import { useState } from "react";

export default function Login({ onLoginExitoso }) {
  const [nombre, setNombre] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Aquí va tu llamada al backend para autenticar
    const res = await fetch('http://localhost:3000/api/usuarios/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, password })
    });

    if (res.ok) {
      onLoginExitoso(); // ← activa la vista principal
    } else {
      alert('Usuario o contraseña incorrectos');
    }
  };

  return (
  <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
    <div className="card shadow p-4" style={{ width: '100%', maxWidth: '400px' }}>
      <h3 className="text-center mb-4">Iniciar Sesión</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Usuario"
            required
          />
        </div>
        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            required
          />
        </div>
        <div className="d-grid">
          <button className="btn btn-success" type="submit">Ingresar</button>
        </div>
      </form>
    </div>
  </div>
);

}

