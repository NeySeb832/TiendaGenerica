// src/services/productoService.js

import API from './api';

const productoService = {
  listar:     ()              => API.get('/productos/'),
  crear:      (datos)         => API.post('/productos/', datos),
  consultar:  (codigo)        => API.get(`/productos/${codigo}/`),
  actualizar: (codigo, datos) => API.put(`/productos/${codigo}/`, datos),
  eliminar:   (codigo)        => API.delete(`/productos/${codigo}/`),
};

export default productoService;
