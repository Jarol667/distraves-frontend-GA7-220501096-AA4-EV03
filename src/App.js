import './App.css';
import { useState } from 'react';
import EmpleadoForm from './components/EmpleadoForm';

// Componente principal de la aplicación de gestión de empleados
function App() {
  // Estado local para almacenar la lista de empleados
  const [empleados, setEmpleados] = useState([]);

  // Función para agregar un nuevo empleado a la lista
  function agregarEmpleado(nuevo) {
    setEmpleados([...empleados, nuevo]);
  }

  return (
    <div className="App">
      <h1>Gestión de empleados</h1>
      <p>Frontend del proyecto formativo en React.</p>

      {/* Componente de formulario para registrar empleados */}
      <EmpleadoForm onAdd={agregarEmpleado} />

      <h2>Lista de empleados</h2>
      <ul>
        {empleados.map((e, i) => (
          <li key={i}>
            {e.nombre} - {e.cargo} - {e.salario}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
