// src/pages/Login.jsx
// HU-001: Formulario de ingreso al sistema

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import usuarioService from '../services/usuarioService';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm]       = useState({ usuario: '', contrasena: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setError('');
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.usuario || !form.contrasena) {
      setError('Por favor ingrese usuario y contraseña.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await usuarioService.login(form.usuario, form.contrasena);
      // Guardar tokens y datos del usuario en localStorage
      localStorage.setItem('access_token',  data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
      localStorage.setItem('usuario',       JSON.stringify(data.usuario));
      navigate('/dashboard');
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Usuario o contraseña errados, intente de nuevo'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.bg}>
      <div style={s.card}>
        <h2 style={s.title}>🏪 Tienda Genérica</h2>
        <p style={s.subtitle}>Ingrese sus credenciales</p>

        <form onSubmit={handleSubmit}>
          <div style={s.field}>
            <label style={s.label}>Usuario</label>
            <input
              name="usuario"
              value={form.usuario}
              onChange={handleChange}
              placeholder="admininicial"
              style={s.input}
            />
          </div>

          <div style={s.field}>
            <label style={s.label}>Contraseña</label>
            <input
              name="contrasena"
              type="password"
              value={form.contrasena}
              onChange={handleChange}
              placeholder="••••••••"
              style={s.input}
            />
          </div>

          {error && <p style={s.error}>{error}</p>}

          <button
            type="submit"
            disabled={loading}
            style={{ ...s.btn, opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Verificando...' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  );
}

const s = {
  bg:       { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #1a237e 0%, #283593 100%)' },
  card:     { background: '#fff', borderRadius: 12, padding: '40px 36px', width: 360, boxShadow: '0 8px 32px rgba(0,0,0,0.2)' },
  title:    { margin: '0 0 4px', fontSize: 22, fontWeight: 700, color: '#1a237e', textAlign: 'center' },
  subtitle: { margin: '0 0 24px', color: '#666', textAlign: 'center', fontSize: 14 },
  field:    { marginBottom: 16 },
  label:    { display: 'block', marginBottom: 6, fontSize: 13, fontWeight: 600, color: '#333' },
  input:    { width: '100%', padding: '10px 12px', border: '1.5px solid #ccc', borderRadius: 8, fontSize: 14, outline: 'none', boxSizing: 'border-box' },
  error:    { background: '#fff3cd', border: '1px solid #ffc107', borderRadius: 6, padding: '8px 12px', color: '#856404', fontSize: 13, marginBottom: 12 },
  btn:      { width: '100%', padding: '12px', background: '#1a237e', color: '#fff', border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: 'pointer' },
};