// src/pages/Ventas.jsx
// HU-018: Crear venta | HU-019: Consultar venta | HU-020: Eliminar venta

import { useState } from 'react';
import ventaService from '../services/ventaService';

const DETALLE_VACIO = { codigo_producto: '', cantidad: '' };

export default function Ventas() {
  const [numero,         setNumero]         = useState('');
  const [cedulaCliente,  setCedulaCliente]  = useState('');
  const [detalles,       setDetalles]       = useState([{ ...DETALLE_VACIO }]);
  const [ventaConsulta,  setVentaConsulta]  = useState(null);
  const [mensaje,        setMensaje]        = useState(null);
  const [loading,        setLoading]        = useState(false);

  const ok  = (texto) => setMensaje({ tipo: 'ok',    texto });
  const err = (texto) => setMensaje({ tipo: 'error', texto });

  const limpiar = () => {
    setNumero('');
    setCedulaCliente('');
    setDetalles([{ ...DETALLE_VACIO }]);
    setVentaConsulta(null);
    setMensaje(null);
  };

  // Manejo de líneas de detalle
  const handleDetalleChange = (i, field, value) => {
    const copia = [...detalles];
    copia[i] = { ...copia[i], [field]: value };
    setDetalles(copia);
  };

  const agregarLinea = () =>
    setDetalles([...detalles, { ...DETALLE_VACIO }]);

  const quitarLinea = (i) => {
    if (detalles.length === 1) return;
    setDetalles(detalles.filter((_, idx) => idx !== i));
  };

  // HU-018: Crear venta
  const handleCrear = async () => {
    if (!cedulaCliente.trim()) { err('Ingrese la cédula del cliente'); return; }
    const lineasValidas = detalles.filter(
      (d) => d.codigo_producto.toString().trim() && d.cantidad.toString().trim()
    );
    if (lineasValidas.length === 0) {
      err('Agregue al menos un producto'); return;
    }
    setLoading(true);
    try {
      const payload = {
        cedula_cliente: parseInt(cedulaCliente),
        detalles: lineasValidas.map((d) => ({
          codigo_producto: parseInt(d.codigo_producto),
          cantidad:        parseInt(d.cantidad),
        })),
      };
      const { data } = await ventaService.crear(payload);
      ok(`Venta #${data.numero} creada — Total: $${parseFloat(data.total).toLocaleString('es-CO')}`);
      limpiar();
    } catch (e) {
      err(e.response?.data?.error || 'Error al crear la venta');
    } finally { setLoading(false); }
  };

  // HU-019: Consultar venta
  const handleConsultar = async () => {
    if (!numero.trim()) { err('Ingrese el número de venta'); return; }
    setLoading(true);
    try {
      const { data } = await ventaService.consultar(numero);
      setVentaConsulta(data);
      setMensaje(null);
    } catch {
      err('Venta Inexistente');
      setVentaConsulta(null);
    } finally { setLoading(false); }
  };

  // HU-020: Eliminar venta
  const handleEliminar = async () => {
    if (!numero.trim()) { err('Ingrese el número de venta'); return; }
    setLoading(true);
    try {
      await ventaService.eliminar(numero);
      ok('Venta Eliminada');
      setVentaConsulta(null);
      setNumero('');
    } catch (e) {
      err(e.response?.data?.error || 'Venta Inexistente');
    } finally { setLoading(false); }
  };

  return (
    <div style={s.page}>

      {/* ── Sección CREAR ────────────────────────────────── */}
      <div style={s.card}>
        <h2 style={s.title}>🛒 Nueva Venta — HU-018</h2>

        {mensaje && (
          <div style={mensaje.tipo === 'ok' ? s.alertOk : s.alertErr}>
            {mensaje.tipo === 'ok' ? '✅ ' : '⚠️ '}{mensaje.texto}
          </div>
        )}

        <div style={{ marginBottom: 16 }}>
          <label style={s.label}>Cédula del Cliente *</label>
          <input
            value={cedulaCliente}
            onChange={(e) => setCedulaCliente(e.target.value)}
            type="number" style={{ ...s.input, maxWidth: 260 }}
            placeholder="Número de cédula"
          />
        </div>

        {/* Tabla de detalles */}
        <div style={s.tablaCabecera}>
          <span style={{ flex: 2 }}>Código Producto</span>
          <span style={{ flex: 1 }}>Cantidad</span>
          <span style={{ width: 36 }} />
        </div>
        {detalles.map((d, i) => (
          <div key={i} style={s.tablaFila}>
            <input
              value={d.codigo_producto}
              onChange={(e) => handleDetalleChange(i, 'codigo_producto', e.target.value)}
              type="number" placeholder="Código" style={{ ...s.input, flex: 2 }}
            />
            <input
              value={d.cantidad}
              onChange={(e) => handleDetalleChange(i, 'cantidad', e.target.value)}
              type="number" placeholder="Cant." style={{ ...s.input, flex: 1, marginLeft: 10 }}
            />
            <button onClick={() => quitarLinea(i)} style={s.btnQuitar} title="Quitar línea">✕</button>
          </div>
        ))}

        <button onClick={agregarLinea} style={s.btnAgregar}>+ Agregar producto</button>

        <div style={{ ...s.botones, marginTop: 18 }}>
          <Boton label="Crear Venta" color="#2e7d32" onClick={handleCrear} loading={loading} />
          <Boton label="Limpiar"     color="#546e7a" onClick={limpiar} />
        </div>
      </div>

      {/* ── Sección CONSULTAR / ELIMINAR ─────────────────── */}
      <div style={s.card}>
        <h2 style={s.title}>🔍 Consultar / Eliminar Venta — HU-019 / HU-020</h2>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 16 }}>
          <div>
            <label style={s.label}>Número de Venta</label>
            <input
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
              type="number" style={{ ...s.input, width: 180 }}
              placeholder="Nro. venta"
            />
          </div>
          <Boton label="Consultar" color="#1565c0" onClick={handleConsultar} loading={loading} />
          <Boton label="Eliminar"  color="#b71c1c" onClick={handleEliminar}  loading={loading} />
        </div>

        {ventaConsulta && (
          <div style={s.ventaDetalle}>
            <div style={s.ventaHeader}>
              <span><strong>Venta #</strong>{ventaConsulta.numero}</span>
              <span><strong>Fecha:</strong> {ventaConsulta.fecha}</span>
              <span><strong>Cliente:</strong> {ventaConsulta.nombre_cliente} ({ventaConsulta.cliente})</span>
              <span style={{ color: '#2e7d32', fontWeight: 700 }}>
                <strong>Total:</strong> ${parseFloat(ventaConsulta.total).toLocaleString('es-CO')}
              </span>
            </div>

            <table style={s.tabla}>
              <thead>
                <tr>
                  <th style={s.th}>Producto</th>
                  <th style={s.th}>Cant.</th>
                  <th style={s.th}>Precio Unit.</th>
                  <th style={s.th}>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {ventaConsulta.detalles.map((det, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={s.td}>{det.nombre_producto} (#{det.producto})</td>
                    <td style={s.td}>{det.cantidad}</td>
                    <td style={s.td}>${parseFloat(det.precio_unitario).toLocaleString('es-CO')}</td>
                    <td style={s.td}>${parseFloat(det.subtotal).toLocaleString('es-CO')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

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
  page:         { padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: 24 },
  card:         { maxWidth: 800, margin: '0 auto', width: '100%', background: '#fff', borderRadius: 12, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.08)' },
  title:        { margin: '0 0 20px', fontSize: 20, fontWeight: 700, color: '#1a237e' },
  alertOk:      { background: '#e8f5e9', border: '1px solid #81c784', borderRadius: 6, padding: '10px 14px', color: '#2e7d32', marginBottom: 16, fontSize: 14 },
  alertErr:     { background: '#fff3e0', border: '1px solid #ffb74d', borderRadius: 6, padding: '10px 14px', color: '#e65100', marginBottom: 16, fontSize: 14 },
  label:        { display: 'block', fontSize: 12, fontWeight: 600, color: '#555', marginBottom: 5 },
  input:        { padding: '9px 12px', border: '1.5px solid #ddd', borderRadius: 7, fontSize: 13, boxSizing: 'border-box', outline: 'none', width: '100%' },
  botones:      { display: 'flex', gap: 10, flexWrap: 'wrap' },
  btn:          { padding: '10px 20px', color: '#fff', border: 'none', borderRadius: 7, fontSize: 13, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' },
  tablaCabecera:{ display: 'flex', gap: 10, marginBottom: 6, padding: '0 4px', fontSize: 12, fontWeight: 600, color: '#555' },
  tablaFila:    { display: 'flex', alignItems: 'center', gap: 0, marginBottom: 8 },
  btnQuitar:    { marginLeft: 8, width: 30, height: 30, border: 'none', borderRadius: 6, background: '#ffebee', color: '#b71c1c', cursor: 'pointer', fontWeight: 700, fontSize: 13 },
  btnAgregar:   { marginTop: 4, padding: '7px 14px', background: '#e3f2fd', color: '#1565c0', border: '1px solid #90caf9', borderRadius: 7, fontSize: 13, cursor: 'pointer', fontWeight: 600 },
  ventaDetalle: { marginTop: 8 },
  ventaHeader:  { display: 'flex', flexWrap: 'wrap', gap: '8px 24px', marginBottom: 16, fontSize: 14, background: '#f5f7fb', borderRadius: 8, padding: '12px 16px' },
  tabla:        { width: '100%', borderCollapse: 'collapse', fontSize: 13 },
  th:           { textAlign: 'left', padding: '8px 10px', background: '#1a237e', color: '#fff', fontWeight: 600 },
  td:           { padding: '8px 10px' },
};
