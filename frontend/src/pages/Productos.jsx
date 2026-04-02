// src/pages/Productos.jsx
// HU-014: Crear | HU-015: Consultar | HU-016: Actualizar | HU-017: Borrar

import { useState } from 'react';
import productoService from '../services/productoService';

const VACIO = { codigo: '', nombre: '', descripcion: '', precio: '', stock: '', proveedor: '' };

export default function Productos() {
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

  // HU-014: Crear
  const handleCrear = async () => {
    if (!completos('nombre', 'precio', 'stock', 'proveedor')) {
      err('Faltan datos del producto'); return;
    }
    setLoading(true);
    try {
      await productoService.crear({
        nombre:      form.nombre,
        descripcion: form.descripcion,
        precio:      parseFloat(form.precio),
        stock:       parseInt(form.stock),
        proveedor:   parseInt(form.proveedor),
      });
      ok('Producto Creado'); limpiar();
    } catch (e) {
      err(e.response?.data?.error || 'Error al crear el producto');
    } finally { setLoading(false); }
  };

  // HU-015: Consultar
  const handleConsultar = async () => {
    if (!completos('codigo')) { err('Ingrese el Código'); return; }
    setLoading(true);
    try {
      const { data } = await productoService.consultar(form.codigo);
      setForm({
        codigo:      data.codigo.toString(),
        nombre:      data.nombre,
        descripcion: data.descripcion,
        precio:      data.precio.toString(),
        stock:       data.stock.toString(),
        proveedor:   data.proveedor.toString(),
      });
      setMensaje(null);
    } catch {
      err('Producto Inexistente'); limpiar();
    } finally { setLoading(false); }
  };

  // HU-016: Actualizar
  const handleActualizar = async () => {
    if (!completos('codigo', 'nombre', 'precio', 'stock', 'proveedor')) {
      err('Datos faltantes'); return;
    }
    setLoading(true);
    try {
      await productoService.actualizar(form.codigo, {
        nombre:      form.nombre,
        descripcion: form.descripcion,
        precio:      parseFloat(form.precio),
        stock:       parseInt(form.stock),
        proveedor:   parseInt(form.proveedor),
      });
      ok('Datos del Producto Actualizados'); limpiar();
    } catch (e) {
      err(e.response?.data?.error || 'Código Errado');
    } finally { setLoading(false); }
  };

  // HU-017: Borrar
  const handleBorrar = async () => {
    if (!completos('codigo')) { err('Ingrese el Código'); return; }
    setLoading(true);
    try {
      await productoService.eliminar(form.codigo);
      ok('Datos del Producto Borrados'); limpiar();
    } catch (e) {
      err(e.response?.data?.error || 'Código Errado');
    } finally { setLoading(false); }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h2 style={s.title}>📦 Gestión de Productos</h2>

        {mensaje && (
          <div style={mensaje.tipo === 'ok' ? s.alertOk : s.alertErr}>
            {mensaje.tipo === 'ok' ? '✅ ' : '⚠️ '}{mensaje.texto}
          </div>
        )}

        <div style={s.grid}>
          <Campo label="Código (auto)"   name="codigo"      value={form.codigo}      onChange={handleChange} type="number" placeholder="Se asigna al crear" />
          <Campo label="Nombre *"        name="nombre"      value={form.nombre}      onChange={handleChange} />
          <Campo label="Precio *"        name="precio"      value={form.precio}      onChange={handleChange} type="number" placeholder="0.00" />
          <Campo label="Stock *"         name="stock"       value={form.stock}       onChange={handleChange} type="number" placeholder="0" />
          <Campo label="NIT Proveedor *" name="proveedor"   value={form.proveedor}   onChange={handleChange} type="number" />
          <Campo label="Descripción"     name="descripcion" value={form.descripcion} onChange={handleChange} />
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
