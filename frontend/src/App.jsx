import { useState } from "react";
import Login from "./components/Login";
import Students from "./components/Students";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(
    localStorage.getItem("token") ? localStorage.getItem("username") : null
  );

  const salir = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUser(null);
  };

  return (
    <div className="app">
      <header className="topbar">
        <h1>Gestión de Estudiantes</h1>
        {user && (
          <div className="sesion">
            <span>Usuario: {user}</span>
            <button className="btn secundario" onClick={salir}>Salir</button>
          </div>
        )}
      </header>
      <main>{user ? <Students onUnauthorized={salir} /> : <Login onLogin={setUser} />}</main>
    </div>
  );
}