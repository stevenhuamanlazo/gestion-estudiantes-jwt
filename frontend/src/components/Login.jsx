import { useState } from "react";
import api from "../api";

export default function Login({ onLogin }) {
  const [modo, setModo] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const enviar = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      if (modo === "register") {
        await api.post("/register", { username, password });
        setMsg("Usuario registrado. Ahora inicia sesión.");
        setModo("login");
      } else {
        const { data } = await api.post("/login", { username, password });
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);
        onLogin(data.username);
      }
    } catch (err) {
      setMsg(err.response?.data?.message || "Datos no válidos o servidor no disponible");
    }
  };

  return (
    <div className="login-page">
      <section className="login-brand">
        <span className="sello">FIS · UNCP</span>
        <h1>Registro<br />Académico</h1>
        <p>Gestión de estudiantes de la Facultad de Ingeniería de Sistemas.</p>
        <small>Desarrollo de Aplicaciones Web · Semestre IX</small>
        <small>Autor: Huamanlazo Pariona, Steven</small>
      </section>

      <section className="login-form">
        <form onSubmit={enviar}>
          <h2>{modo === "login" ? "Acceso al sistema" : "Crear cuenta"}</h2>
          <p className="sub">
            {modo === "login" ? "Ingresa con tus credenciales." : "Regístrate para administrar estudiantes."}
          </p>
          <label>Usuario
            <input value={username} onChange={(e) => setUsername(e.target.value)} required />
          </label>
          <label>Contraseña
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={4} />
          </label>
          <button className="btn" type="submit">{modo === "login" ? "Ingresar" : "Registrarme"}</button>
          {msg && <p className="aviso">{msg}</p>}
          <button type="button" className="link"
                  onClick={() => { setMsg(""); setModo(modo === "login" ? "register" : "login"); }}>
            {modo === "login" ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Inicia sesión"}
          </button>
        </form>
      </section>
    </div>
  );
}