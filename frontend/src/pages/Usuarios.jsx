// src/pages/Usuarios.jsx
// HU-002: Crear | HU-003: Consultar | HU-004: Actualizar | HU-005: Borrar

import { useState } from 'react';
import usuarioService from '../services/usuarioService';

const VACIO = { cedula: '', nombre: '', correo: '', usuario: '', contrasena: '' };

export default function Usuarios() {
  const [form, setForm]       = useState(VACIO);
  const [mensaje, setMensaje] = useState(null);  // { tipo: 'ok'|'error', texto }
  const [loading, setLoading] = useState(false);

  const limpiar = () => { setForm(VACIO); setMensaje(null); };
  const ok  = (texto) => setMensaje({ tipo: 'ok',    texto });
  const err = (texto) => setMensaje({ tipo: 'error', texto });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Verifica que los campos indicados no estén vacíos
  const completos = (...campos) =>
    campos.every((c) => form[c]?.toString().trim() !== '');

  // ── HU-002: Crear ─────────────────────────────────────────
  const handleCrear = async () => {
    if (!completos('cedula', 'nombre', 'correo', 'usuario', 'contrasena')) {
      err('Faltan datos del usuario');
      return;
    }
    setLoading(true);
    try {
      await usuarioService.crear({
        cedula:     parseInt(form.cedula),
        nombre:     form.nombre,
        correo:     form.correo,
        usuario:    form.usuario,
        contrasena: form.contrasena,
      });
      ok('Usuario Creado');
      limpiar();
    } catch (e) {
      err(e.response?.data?.error || 'Error al crear el usuario');
    } finally {
      setLoading(false);
    }
  };

  // ── HU-003: Consultar ──────────────────────────────────────
  const handleConsultar = async () => {
    if (!completos('cedula')) { err('Ingrese la cédula'); return; }
    setLoading(true);
    try {
      const { data } = await usuarioService.consultar(form.cedula);
      setForm({
        cedula:     data.cedula,
        nombre:     data.nombre,
        correo:     data.correo,
        usuario:    data.usuario,
        contrasena: '',
      });
      setMensaje(null);
    } catch {
      err('Usuario Inexistente');
      limpiar();
    } finally {
      setLoading(false);
    }
  };

  // ── HU-004: Actualizar ─────────────────────────────────────
  const handleActualizar = async () => {
    if (!completos('cedula', 'nombre', 'correo', 'usuario')) {
      err('Datos faltantes');
      return;
    }
    setLoading(true);
    try {
      await usuarioService.actualizar(form.cedula, {
        nombre:     form.nombre,
        correo:     form.correo,
        usuario:    form.usuario,
        contrasena: form.contrasena || undefined,
      });
      ok('Datos del Usuario Actualizados');
      limpiar();
    } catch (e) {
      err(e.response?.data?.error || 'Cédula Errada');
    } finally {
      setLoading(false);
    }
  };

  // ── HU-005: Borrar ─────────────────────────────────────────
  const handleBorrar = async () => {
    if (!completos('cedula')) { err('Ingrese la cédula'); return; }
    setLoading(true);
    try {
      await usuarioService.eliminar(form.cedula);
      ok('Datos del Usuario Borrados');
      limpiar();
    } catch (e) {
      err(e.response?.data?.error || 'Cédula Errada');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h2 style={s.title}>👤 Gestión de Usuarios</h2>

        {mensaje && (
          <div style={mensaje.tipo === 'ok' ? s.alertOk : s.alertErr}>
            {mensaje.tipo === 'ok' ? '✅ ' : '⚠️ '}{mensaje.texto}
          </div>
        )}

        <div style={s.grid}>
          <Campo label="Cédula *"             name="cedula"     value={form.cedula}     onChange={handleChange} type="number" />
          <Campo label="Nombre Completo *"    name="nombre"     value={form.nombre}     onChange={handleChange} />
          <Campo label="Correo Electrónico *" name="correo"     value={form.correo}     onChange={handleChange} type="email" />
          <Campo label="Usuario *"            name="usuario"    value={form.usuario}    onChange={handleChange} />
          <Campo
            label="Contraseña *"
            name="contrasena"
            value={form.contrasena}
            onChange={handleChange}
            type="password"
            placeholder="Dejar vacío para no cambiar"
          />
        </div>

        <div style={s.botones}>
          <Boton label="Consultar"  color="#1565c0" onClick={handleConsultar} loading={loading} />
          <Boton label="Crear"      color="#2e7d32" onClick={handleCrear}     loading={loading} />
          <Boton label="Actualizar" color="#e65100" onClick={handleActualizar} loading={loading} />
          <Boton label="Borrar"     color="#b71c1c" onClick={handleBorrar}    loading={loading} />
          <Boton label="Limpiar"    color="#546e7a" onClick={limpiar} />
        </div>
      </div>
    </div>
  );
}

function Campo({ label, name, value, onChange, type = 'text', placeholder = '' }) {
  return (
    <div>
      <label style={s.label}>{label}</label>
      <input
        name={name} value={value} onChange={onChange}
        type={type} placeholder={placeholder} style={s.input}
      />
    </div>
  );
}

function Boton({ label, color, onClick, loading }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{ ...s.btn, background: color, opacity: loading ? 0.6 : 1 }}
    >
      {label}
    </button>
  );
}

const s = {
  page:     { padding: '32px 24px' },
  card:     { maxWidth: 740, margin: '0 auto', background: '#fff', borderRadius: 12, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.08)' },
  title:    { margin: '0 0 20px', fontSize: 20, fontWeight: 700, color: '#1a237e' },
  alertOk:  { background: '#e8f5e9', border: '1px solid #81c784', borderRadius: 6, padding: '10px 14px', color: '#2e7d32', marginBottom: 16, fontSize: 14 },
  alertErr: { background: '#fff3e0', border: '1px solid #ffb74d', borderRadius: 6, padding: '10px 14px', color: '#e65100', marginBottom: 16, fontSize: 14 },
  grid:     { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 24px', marginBottom: 24 },
  label:    { display: 'block', fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 5 },
  input:    { width: '100%', padding: '9px 12px', border: '1.5px solid #ddd', borderRadius: 7, fontSize: 13, boxSizing: 'border-box', outline: 'none' },
  botones:  { display: 'flex', gap: 10, flexWrap: 'wrap' },
  btn:      { padding: '10px 20px', color: '#fff', border: 'none', borderRadius: 7, fontSize: 13, fontWeight: 600, cursor: 'pointer' },
};