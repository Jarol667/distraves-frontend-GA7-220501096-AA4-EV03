// Formulario controlado para registrar un nuevo empleado
import React, { useState } from 'react';

function EmpleadoForm({ onAdd }) {
  // Estados locales para cada campo del formulario
  const [nombre, setNombre] = useState('');
  const [cargo, setCargo] = useState('');
  const [salario, setSalario] = useState('');

  // Maneja el envío del formulario y envía los datos al componente padre
  function handleSubmit(e) {
    e.preventDefault();
    onAdd({ nombre, cargo, salario });
    // Limpia los campos del formulario después de agregar
    setNombre('');
    setCargo('');
    setSalario('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registrar empleado</h2>
      <input
        placeholder="Nombre"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        required
      />
      <input
        placeholder="Cargo"
        value={cargo}
        onChange={e => setCargo(e.target.value)}
        required
      />
      <input
        placeholder="Salario"
        type="number"
        value={salario}
        onChange={e => setSalario(e.target.value)}
        required
      />
      <button type="submit">Agregar</button>
    </form>
  );
}

export default EmpleadoForm;
