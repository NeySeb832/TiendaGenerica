// src/services/clienteService.js

import API from './api';

const clienteService = {
  listar:     ()              => API.get('/clientes/'),
  crear:      (datos)         => API.post('/clientes/', datos),
  consultar:  (cedula)        => API.get(`/clientes/${cedula}/`),
  actualizar: (cedula, datos) => API.put(`/clientes/${cedula}/`, datos),
  eliminar:   (cedula)        => API.delete(`/clientes/${cedula}/`),
};

export default clienteService;