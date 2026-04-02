// src/pages/Dashboard.jsx
// Menú lateral de navegación — layout principal del sistema

import { useNavigate, Outlet, NavLink } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const usuario  = JSON.parse(localStorage.getItem('usuario') || '{}');

  const cerrarSesion = () => {
    localStorage.clear();
    navigate('/login');
  };

  const menu = [
    { path: 'usuarios',    label: '👤 Usuarios',    sprint: 1 },
    { path: 'clientes',    label: '🧑‍💼 Clientes',    sprint: 2 },
    { path: 'proveedores', label: '🏭 Proveedores',  sprint: 2 },
    { path: 'productos',   label: '📦 Productos',    sprint: 3 },
    { path: 'ventas',      label: '🛒 Ventas',       sprint: 4 },
    { path: 'reportes',    label: '📊 Reportes',     sprint: 5 },
  ];

  return (
    <div style={s.layout}>
      <aside style={s.sidebar}>
        <div style={s.brand}>🏪 Tienda Genérica</div>
        <div style={s.userInfo}>
          <small style={{ color: '#90caf9' }}>Bienvenido,</small>
          <div style={s.userName}>{usuario.nombre || 'Usuario'}</div>
        </div>
        <nav>
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={`/dashboard/${item.path}`}
              style={({ isActive }) => ({
                ...s.link,
                ...(isActive ? s.linkActive : {}),
              })}
            >
              <span>{item.label}</span>
              <span style={s.badge}>S{item.sprint}</span>
            </NavLink>
          ))}
        </nav>
        <button style={s.logout} onClick={cerrarSesion}>
          🚪 Cerrar Sesión
        </button>
      </aside>

      <main style={s.main}>
        <Outlet />
      </main>
    </div>
  );
}

const s = {
  layout:   { display: 'flex', minHeight: '100vh', fontFamily: 'Inter, sans-serif' },
  sidebar:  { width: 230, background: '#1a237e', display: 'flex', flexDirection: 'column', padding: '0 0 24px' },
  brand:    { color: '#fff', fontWeight: 700, fontSize: 16, padding: '24px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.15)' },
  userInfo: { padding: '14px 20px 12px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: 8 },
  userName: { color: '#fff', fontSize: 14, fontWeight: 600, marginTop: 2 },
  link:     { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '11px 20px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: 13, borderLeft: '3px solid transparent' },
  linkActive: { background: 'rgba(255,255,255,0.12)', color: '#fff', borderLeft: '3px solid #90caf9' },
  badge:    { fontSize: 10, background: 'rgba(255,255,255,0.15)', padding: '2px 7px', borderRadius: 10 },
  logout:   { margin: 'auto 16px 0', padding: '10px', background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 7, cursor: 'pointer', fontSize: 13 },
  main:     { flex: 1, background: '#f5f7fb', overflowY: 'auto' },
};