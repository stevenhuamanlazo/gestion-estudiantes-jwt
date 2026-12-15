import { useEffect, useMemo, useState } from "react";
import api from "../api";

const vacio = { codigo: "", dni: "", nombres: "", apellidos: "", correo: "", carrera: "" };
const campos = [
  ["codigo", "Código", "Ej. 2021101343L"],
  ["dni", "DNI", "8 dígitos"],
  ["nombres", "Nombres", ""],
  ["apellidos", "Apellidos", ""],
  ["correo", "Correo electrónico", "nombre@uncp.edu.pe"],
  ["carrera", "Carrera profesional", "Ingeniería de Sistemas"],
];

const iniciales = (s) => ((s.nombres?.[0] ?? "") + (s.apellidos?.[0] ?? "")).toUpperCase();

export default function Students({ onUnauthorized }) {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState(vacio);
  const [editId, setEditId] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const avisar = (texto) => {
    setOk(texto);
    setTimeout(() => setOk(""), 3000);
  };

  const manejarError = (err, texto) => {
    if (err.response?.status === 401) onUnauthorized();
    else setError(err.response?.data?.message || texto);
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
    setError("");
    try {
      if (editId) {
        await api.put(`/students/${editId}`, form);
        avisar("Estudiante actualizado correctamente");
      } else {
        await api.post("/students", form);
        avisar("Estudiante registrado correctamente");
      }
      setForm(vacio);
      setEditId(null);
      cargar();
    } catch (err) {
      manejarError(err, "No se pudo guardar. Revisa los datos (DNI de 8 dígitos; código y DNI no repetidos).");
    }
  };

  const editar = (s) => {
    setEditId(s.id);
    setError("");
    setForm({ codigo: s.codigo, dni: s.dni, nombres: s.nombres, apellidos: s.apellidos, correo: s.correo, carrera: s.carrera });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelar = () => { setEditId(null); setForm(vacio); setError(""); };

  const eliminar = async (id) => {
    if (!window.confirm("¿Eliminar este estudiante?")) return;
    try {
      await api.delete(`/students/${id}`);
      avisar("Estudiante eliminado");
      cargar();
    } catch (err) {
      manejarError(err, "No se pudo eliminar");
    }
  };

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return lista;
    return lista.filter((s) =>
      [s.codigo, s.dni, s.nombres, s.apellidos, s.correo, s.carrera].join(" ").toLowerCase().includes(q)
    );
  }, [lista, busqueda]);

  const carreras = new Set(lista.map((s) => (s.carrera || "").trim().toLowerCase())).size;
  const ultimo = lista.length ? lista[lista.length - 1] : null;

  return (
    <>
      <section className="stats">
        <div className="stat">
          <span className="stat-num">{lista.length}</span>
          <span className="stat-txt">Estudiantes registrados</span>
        </div>
        <div className="stat">
          <span className="stat-num">{carreras}</span>
          <span className="stat-txt">Carreras profesionales</span>
        </div>
        <div className="stat">
          <span className="stat-nom">{ultimo ? `${ultimo.nombres} ${ultimo.apellidos}` : "—"}</span>
          <span className="stat-txt">Último registro</span>
        </div>
      </section>

      <section className={`panel ${editId ? "editando" : ""}`}>
        <div className="panel-cab">
          <h2>{editId ? "Editar estudiante" : "Nuevo estudiante"}</h2>
          {editId && <span className="etiqueta">Modo edición</span>}
        </div>
        <form onSubmit={guardar} className="grid">
          {campos.map(([name, label, ph]) => (
            <label key={name}>{label}
              <input name={name} value={form[name]} onChange={cambiar} placeholder={ph} required
                     type={name === "correo" ? "email" : "text"} />
            </label>
          ))}
          <div className="acciones">
            <button className="btn" type="submit">{editId ? "Guardar cambios" : "Registrar estudiante"}</button>
            {editId && <button className="btn sec" type="button" onClick={cancelar}>Cancelar</button>}
          </div>
        </form>
        {error && <p className="aviso error">{error}</p>}
        {ok && <p className="aviso ok">{ok}</p>}
      </section>

      <section className="panel">
        <div className="panel-cab">
          <h2>Nómina de estudiantes</h2>
          <input className="buscador" type="search" placeholder="Buscar por nombre, código o DNI"
                 value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </div>
        <div className="tabla-wrap">
          <table>
            <thead>
              <tr>
                <th>Código</th><th>Estudiante</th><th>DNI</th><th>Correo</th><th>Carrera</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((s) => (
                <tr key={s.id}>
                  <td className="mono">{s.codigo}</td>
                  <td>
                    <div className="persona">
                      <span className="iniciales">{iniciales(s)}</span>
                      <span>{s.nombres} {s.apellidos}</span>
                    </div>
                  </td>
                  <td className="mono">{s.dni}</td>
                  <td>{s.correo}</td>
                  <td><span className="chip">{s.carrera}</span></td>
                  <td className="celda-acciones">
                    <button className="accion" onClick={() => editar(s)}>Editar</button>
                    <button className="accion peligro" onClick={() => eliminar(s.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
              {filtrados.length === 0 && (
                <tr><td colSpan="6" className="vacio">No se encontraron estudiantes</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="pie-tabla">Mostrando {filtrados.length} de {lista.length}</p>
      </section>
    </>
  );
}