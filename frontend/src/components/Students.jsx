import { useEffect, useState } from "react";
import api from "../api";

const vacio = { codigo: "", dni: "", nombres: "", apellidos: "", correo: "", carrera: "" };
const campos = [
  ["codigo", "Código"],
  ["dni", "DNI"],
  ["nombres", "Nombres"],
  ["apellidos", "Apellidos"],
  ["correo", "Correo electrónico"],
  ["carrera", "Carrera profesional"],
];

export default function Students({ onUnauthorized }) {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState(vacio);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState("");

  const manejarError = (err, texto) => {
    if (err.response?.status === 401) onUnauthorized();
    else setMsg(texto);
  };

  const cargar = async () => {
    try {
      const { data } = await api.get("/students");
      setLista(data);
    } catch (err) {
      manejarError(err, "Error al cargar los estudiantes");
    }
  };

  useEffect(() => { cargar(); }, []);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const guardar = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      if (editId) await api.put(`/students/${editId}`, form);
      else await api.post("/students", form);
      setForm(vacio);
      setEditId(null);
      cargar();
    } catch (err) {
      manejarError(err, "No se pudo guardar. Revisa los datos (DNI de 8 dígitos; código y DNI no repetidos).");
    }
  };

  const editar = (s) => {
    setEditId(s.id);
    setForm({ codigo: s.codigo, dni: s.dni, nombres: s.nombres, apellidos: s.apellidos, correo: s.correo, carrera: s.carrera });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelar = () => { setEditId(null); setForm(vacio); setMsg(""); };

  const eliminar = async (id) => {
    if (!window.confirm("¿Eliminar este estudiante?")) return;
    try {
      await api.delete(`/students/${id}`);
      cargar();
    } catch (err) {
      manejarError(err, "No se pudo eliminar");
    }
  };

  return (
    <>
      <section className="card">
        <h2>{editId ? "Editar estudiante" : "Registrar estudiante"}</h2>
        <form onSubmit={guardar} className="grid">
          {campos.map(([name, label]) => (
            <label key={name}>{label}
              <input name={name} value={form[name]} onChange={cambiar} required
                     type={name === "correo" ? "email" : "text"} />
            </label>
          ))}
          <div className="acciones">
            <button className="btn" type="submit">{editId ? "Actualizar" : "Registrar"}</button>
            {editId && <button className="btn secundario" type="button" onClick={cancelar}>Cancelar</button>}
          </div>
        </form>
        {msg && <p className="msg">{msg}</p>}
      </section>

      <section className="card">
        <h2>Lista de estudiantes ({lista.length})</h2>
        <div className="tabla-wrap">
          <table>
            <thead>
              <tr>
                <th>Código</th><th>DNI</th><th>Nombres</th><th>Apellidos</th>
                <th>Correo</th><th>Carrera</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((s) => (
                <tr key={s.id}>
                  <td>{s.codigo}</td><td>{s.dni}</td><td>{s.nombres}</td><td>{s.apellidos}</td>
                  <td>{s.correo}</td><td>{s.carrera}</td>
                  <td className="acciones">
                    <button className="btn pequeno" onClick={() => editar(s)}>Editar</button>
                    <button className="btn pequeno peligro" onClick={() => eliminar(s.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
              {lista.length === 0 && (
                <tr><td colSpan="7" className="vacio">No hay estudiantes registrados</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}