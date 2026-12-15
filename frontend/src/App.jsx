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

  if (!user) return <Login onLogin={setUser} />;

  const fecha = new Date().toLocaleDateString("es-PE", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  return (
    <div className="shell">
      <aside className="side">
        <div className="marca">
          <span className="sello">FIS · UNCP</span>
          <strong>Registro Académico</strong>
        </div>
        <nav>
          <span className="nav-item">Estudiantes</span>
        </nav>
        <p className="firma">Evaluación Final · Semestre IX<br />Huamanlazo Pariona, Steven</p>
        <div className="side-pie">
          <div className="usuario">
            <span className="avatar">{user[0].toUpperCase()}</span>
            <span>{user}</span>
          </div>
          <button className="btn-salir" onClick={salir}>Cerrar sesión</button>
        </div>
      </aside>

      <div className="contenido">
        <header className="cabecera">
          <h1>Estudiantes</h1>
          <p>{fecha.charAt(0).toUpperCase() + fecha.slice(1)}</p>
        </header>
        <main>
          <Students onUnauthorized={salir} />
        </main>
      </div>
    </div>
  );
}