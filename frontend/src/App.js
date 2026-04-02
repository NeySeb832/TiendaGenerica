// src/App.js

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login       from './pages/Login';
import Dashboard   from './pages/Dashboard';
import Usuarios    from './pages/Usuarios';
import Clientes    from './pages/Clientes';
import Proveedores from './pages/Proveedores';
import Productos   from './pages/Productos';
import Ventas      from './pages/Ventas';
import Reportes    from './pages/Reportes';

function Protegida({ children }) {
  return localStorage.getItem('access_token')
    ? children
    : <Navigate to="/login" replace />;
}

const Pronto = ({ nombre }) => (
  <div style={{ padding: 48, textAlign: 'center', color: '#aaa' }}>
    <h3 style={{ color: '#666' }}>🔧 {nombre}</h3>
    <p>Este módulo se implementará en el siguiente sprint.</p>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"      element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Protegida><Dashboard /></Protegida>}>
          <Route path="usuarios"    element={<Usuarios />} />
          <Route path="clientes"    element={<Clientes />} />
          <Route path="proveedores" element={<Proveedores />} />  {/* ← nueva */}
          <Route path="productos"   element={<Productos />} />
          <Route path="ventas"      element={<Ventas />} />
          <Route path="reportes"    element={<Reportes />} />
          <Route index element={<Navigate to="usuarios" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
