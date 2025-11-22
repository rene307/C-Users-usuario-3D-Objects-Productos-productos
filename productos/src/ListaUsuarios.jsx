// src/ListaUsuarios.jsx
import { useState } from 'react';

import Usuario from './Usuario'; // 👈 ESTE IMPORT ES CLAVE
/*
SE CREA LA FUNCION

*/
export default function ListaUsuarios() {
  const usuarios = ["Ana", "Pedro", "Luis"];  // SE ALMACENAN LOS NOMBRES
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(""); // SE GENERA CONSTATE QUE VA HACER LA REDERIZACION

  const seleccionarUsuario = (nombre) => {     //SE CREA LA FUNCION PARA AGREGAR
    setUsuarioSeleccionado(nombre);
  };

  return (
    <div>
      <h1>Usuario seleccionado: {usuarioSeleccionado}</h1>

      {usuarios.map((nombre) => (
        <Usuario
          key={nombre}
          nombre={nombre}
          onSeleccionar={seleccionarUsuario}
        />
      ))}
    </div>
  );
}
