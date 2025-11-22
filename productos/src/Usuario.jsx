export default function Usuario({ nombre, onSeleccionar }) {
  return (
    <div>
      <p>{nombre}</p>
      <button onClick={() => onSeleccionar(nombre)}>
        Seleccionar
      </button>
    </div>
  );
}
