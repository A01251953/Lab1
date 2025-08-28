import "./App.css";
import HolaMundo from "./components/HolaMundo.jsx";
import Saludo from "./components/Saludo.jsx";
import ListaAeropuertos from "./components/ListaAeropuertos.jsx";

export default function App() {
  return (
    <div className="App">
      <h1>Mi App React + Vite</h1>
      <HolaMundo />
      <Saludo />
      <ListaAeropuertos />
    </div>
  );
}
