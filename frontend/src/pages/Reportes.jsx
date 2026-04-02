// src/pages/Reportes.jsx
// HU-021: Reporte de Ventas | HU-022: Inventario | HU-023: Ventas por Cliente

import { useState } from 'react';
import reporteService from '../services/reporteService';

const REPORTES = [
  { key: 'ventas',           label: '🧾 Reporte de Ventas',           fn: (svc) => svc.ventas() },
  { key: 'inventario',       label: '📦 Inventario de Productos',     fn: (svc) => svc.inventario() },
  { key: 'ventasPorCliente', label: '👥 Ventas por Cliente',          fn: (svc) => svc.ventasPorCliente() },
];

const COLUMNAS = {
  ventas: [
    { key: 'numero',         label: 'N° Venta' },
    { key: 'fecha',          label: 'Fecha' },
    { key: 'nombre_cliente', label: 'Cliente' },
    { key: 'cedula_cliente', label: 'Cédula' },
    { key: 'total',          label: 'Total ($)',     dinero: true },
  ],
  inventario: [
    { key: 'codigo',           label: 'Código' },
    { key: 'nombre',           label: 'Producto' },
    { key: 'proveedor',        label: 'Proveedor' },
    { key: 'precio',           label: 'Precio ($)',         dinero: true },
    { key: 'stock',            label: 'Stock' },
    { key: 'valor_inventario', label: 'Valor Inventario ($)', dinero: true },
  ],
  ventasPorCliente: [
    { key: 'cedula',        label: 'Cédula' },
    { key: 'nombre',        label: 'Cliente' },
    { key: 'num_ventas',    label: 'N° Ventas' },
    { key: 'total_compras', label: 'Total Compras ($)', dinero: true },
  ],
};

export default function Reportes() {
  const [activo,   setActivo]   = useState(null);
  const [datos,    setDatos]    = useState([]);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);

  const cargar = async (reporte) => {
    setActivo(reporte.key);
    setDatos([]);
    setError(null);
    setLoading(true);
    try {
      const { data } = await reporte.fn(reporteService);
      setDatos(data);
    } catch {
      setError('Error al cargar el reporte');
    } finally {
      setLoading(false);
    }
  };

  const columnas = activo ? COLUMNAS[activo] : [];

  const fmt = (val) =>
    parseFloat(val).toLocaleString('es-CO', { minimumFractionDigits: 2 });

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h2 style={s.title}>📊 Reportes</h2>

        {/* Botones de reporte */}
        <div style={s.botones}>
          {REPORTES.map((r) => (
            <button
              key={r.key}
              onClick={() => cargar(r)}
              disabled={loading}
              style={{
                ...s.btn,
                background: activo === r.key ? '#1a237e' : '#e8eaf6',
                color:      activo === r.key ? '#fff'    : '#1a237e',
              }}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Estado */}
        {loading && <p style={s.info}>Cargando...</p>}
        {error   && <p style={s.errTxt}>{error}</p>}

        {/* Tabla */}
        {!loading && datos.length > 0 && (
          <>
            <p style={s.total}>{datos.length} registro(s)</p>
            <div style={s.tableWrap}>
              <table style={s.tabla}>
                <thead>
                  <tr>
                    {columnas.map((c) => (
                      <th key={c.key} style={s.th}>{c.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {datos.map((fila, i) => (
                    <tr key={i} style={i % 2 === 0 ? s.trPar : s.trImpar}>
                      {columnas.map((c) => (
                        <td key={c.key} style={{ ...s.td, textAlign: c.dinero ? 'right' : 'left' }}>
                          {c.dinero ? fmt(fila[c.key]) : fila[c.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {!loading && activo && datos.length === 0 && !error && (
          <p style={s.info}>No hay datos para mostrar.</p>
        )}
      </div>
    </div>
  );
}

const s = {
  page:      { padding: '32px 24px' },
  card:      { maxWidth: 900, margin: '0 auto', background: '#fff', borderRadius: 12, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.08)' },
  title:     { margin: '0 0 20px', fontSize: 20, fontWeight: 700, color: '#1a237e' },
  botones:   { display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 },
  btn:       { padding: '10px 18px', border: '1.5px solid #1a237e', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s' },
  info:      { color: '#888', fontSize: 14, marginTop: 16 },
  errTxt:    { color: '#b71c1c', fontSize: 14, marginTop: 16 },
  total:     { fontSize: 12, color: '#666', marginBottom: 8 },
  tableWrap: { overflowX: 'auto' },
  tabla:     { width: '100%', borderCollapse: 'collapse', fontSize: 13 },
  th:        { padding: '10px 12px', background: '#1a237e', color: '#fff', fontWeight: 600, textAlign: 'left', whiteSpace: 'nowrap' },
  td:        { padding: '9px 12px', whiteSpace: 'nowrap' },
  trPar:     { background: '#fff' },
  trImpar:   { background: '#f5f7fb' },
};
