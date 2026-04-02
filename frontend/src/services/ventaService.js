// src/services/ventaService.js

import API from './api';

const ventaService = {
  listar:    ()              => API.get('/ventas/'),
  crear:     (datos)         => API.post('/ventas/', datos),
  consultar: (numero)        => API.get(`/ventas/${numero}/`),
  eliminar:  (numero)        => API.delete(`/ventas/${numero}/`),
};

export default ventaService;
