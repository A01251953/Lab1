import { airports } from "../airports.js";  

export default function ListaAeropuertos() {
  return (
    <div>
      <h3>Lista de Aeropuertos</h3>
      <ul>
        {airports.map((a) => (
          <li key={a.code}>
            {a.code} — {a.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
