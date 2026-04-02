// src/services/proveedorService.js

import API from './api';

const proveedorService = {
  listar:     ()           => API.get('/proveedores/'),
  crear:      (datos)      => API.post('/proveedores/', datos),
  consultar:  (nit)        => API.get(`/proveedores/${nit}/`),
  actualizar: (nit, datos) => API.put(`/proveedores/${nit}/`, datos),
  eliminar:   (nit)        => API.delete(`/proveedores/${nit}/`),
};

export default proveedorService;