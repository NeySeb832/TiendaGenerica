// src/services/usuarioService.js
// Todas las llamadas HTTP al módulo de usuarios

import API from './api';

const usuarioService = {

  // POST /api/auth/login/
  login: (usuario, contrasena) =>
    API.post('/auth/login/', { usuario, contrasena }),

  // GET /api/usuarios/
  listar: () =>
    API.get('/usuarios/'),

  // POST /api/usuarios/   — HU-002
  crear: (datos) =>
    API.post('/usuarios/', datos),

  // GET /api/usuarios/:cedula/   — HU-003
  consultar: (cedula) =>
    API.get(`/usuarios/${cedula}/`),

  // PUT /api/usuarios/:cedula/   — HU-004
  actualizar: (cedula, datos) =>
    API.put(`/usuarios/${cedula}/`, datos),

  // DELETE /api/usuarios/:cedula/   — HU-005
  eliminar: (cedula) =>
    API.delete(`/usuarios/${cedula}/`),
};

export default usuarioService;