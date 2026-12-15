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
    <div className="card login">
      <h2>{modo === "login" ? "Iniciar sesión" : "Crear cuenta"}</h2>
      <form onSubmit={enviar}>
        <label>Usuario
          <input value={username} onChange={(e) => setUsername(e.target.value)} required />
        </label>
        <label>Contraseña
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={4} />
        </label>
        <button className="btn" type="submit">{modo === "login" ? "Ingresar" : "Registrarme"}</button>
      </form>
      {msg && <p className="msg">{msg}</p>}
      <button className="link" onClick={() => { setMsg(""); setModo(modo === "login" ? "register" : "login"); }}>
        {modo === "login" ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Inicia sesión"}
      </button>
    </div>
  );
}