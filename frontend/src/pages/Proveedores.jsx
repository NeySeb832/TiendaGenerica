// src/pages/Proveedores.jsx
// HU-010: Crear | HU-011: Consultar | HU-012: Actualizar | HU-013: Borrar

import { useState } from 'react';
import proveedorService from '../services/proveedorService';

const VACIO = { nit: '', nombre: '', direccion: '', telefono: '', ciudad: '' };

export default function Proveedores() {
  const [form, setForm]       = useState(VACIO);
  const [mensaje, setMensaje] = useState(null);
  const [loading, setLoading] = useState(false);

  const limpiar = () => { setForm(VACIO); setMensaje(null); };
  const ok  = (texto) => setMensaje({ tipo: 'ok',    texto });
  const err = (texto) => setMensaje({ tipo: 'error', texto });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const completos = (...campos) =>
    campos.every((c) => form[c]?.toString().trim() !== '');

  // HU-010: Crear
  const handleCrear = async () => {
    if (!completos('nit', 'nombre', 'direccion', 'telefono', 'ciudad')) {
      err('Faltan datos del proveedor'); return;
    }
    setLoading(true);
    try {
      await proveedorService.crear({
        nit:       parseInt(form.nit),
        nombre:    form.nombre,
        direccion: form.direccion,
        telefono:  form.telefono,
        ciudad:    form.ciudad,
      });
      ok('Proveedor Creado'); limpiar();
    } catch (e) {
      err(e.response?.data?.error || 'Error al crear el proveedor');
    } finally { setLoading(false); }
  };

  // HU-011: Consultar
  const handleConsultar = async () => {
    if (!completos('nit')) { err('Ingrese el NIT'); return; }
    setLoading(true);
    try {
      const { data } = await proveedorService.consultar(form.nit);
      setForm({ ...data, nit: data.nit.toString() });
      setMensaje(null);
    } catch {
      err('Proveedor Inexistente'); limpiar();
    } finally { setLoading(false); }
  };

  // HU-012: Actualizar
  const handleActualizar = async () => {
    if (!completos('nit', 'nombre', 'direccion', 'telefono', 'ciudad')) {
      err('Datos faltantes'); return;
    }
    setLoading(true);
    try {
      await proveedorService.actualizar(form.nit, {
        nombre:    form.nombre,
        direccion: form.direccion,
        telefono:  form.telefono,
        ciudad:    form.ciudad,
      });
      ok('Datos del Proveedor Actualizados'); limpiar();
    } catch (e) {
      err(e.response?.data?.error || 'NIT Errado');
    } finally { setLoading(false); }
  };

  // HU-013: Borrar
  const handleBorrar = async () => {
    if (!completos('nit')) { err('Ingrese el NIT'); return; }
    setLoading(true);
    try {
      await proveedorService.eliminar(form.nit);
      ok('Datos del Proveedor Borrados'); limpiar();
    } catch (e) {
      err(e.response?.data?.error || 'NIT Errado');
    } finally { setLoading(false); }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h2 style={s.title}>🏭 Gestión de Proveedores</h2>

        {mensaje && (
          <div style={mensaje.tipo === 'ok' ? s.alertOk : s.alertErr}>
            {mensaje.tipo === 'ok' ? '✅ ' : '⚠️ '}{mensaje.texto}
          </div>
        )}

        <div style={s.grid}>
          <Campo label="NIT *"              name="nit"       value={form.nit}       onChange={handleChange} type="number" />
          <Campo label="Nombre Proveedor *" name="nombre"    value={form.nombre}    onChange={handleChange} />
          <Campo label="Dirección *"        name="direccion" value={form.direccion} onChange={handleChange} />
          <Campo label="Teléfono *"         name="telefono"  value={form.telefono}  onChange={handleChange} />
          <Campo label="Ciudad *"           name="ciudad"    value={form.ciudad}    onChange={handleChange} />
        </div>

        <div style={s.botones}>
          <Boton label="Consultar"  color="#1565c0" onClick={handleConsultar}  loading={loading} />
          <Boton label="Crear"      color="#2e7d32" onClick={handleCrear}      loading={loading} />
          <Boton label="Actualizar" color="#e65100" onClick={handleActualizar} loading={loading} />
          <Boton label="Borrar"     color="#b71c1c" onClick={handleBorrar}     loading={loading} />
          <Boton label="Limpiar"    color="#546e7a" onClick={limpiar} />
        </div>
      </div>
    </div>
  );
}

function Campo({ label, name, value, onChange, type = 'text' }) {
  return (
    <div>
      <label style={s.label}>{label}</label>
      <input
        name={name} value={value} onChange={onChange}
        type={type} style={s.input}
      />
    </div>
  );
}

function Boton({ label, color, onClick, loading }) {
  return (
    <button onClick={onClick} disabled={loading}
      style={{ ...s.btn, background: color, opacity: loading ? 0.6 : 1 }}>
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