// src/services/reporteService.js

import API from './api';

const reporteService = {
  ventas:           () => API.get('/reportes/ventas/'),
  inventario:       () => API.get('/reportes/inventario/'),
  ventasPorCliente: () => API.get('/reportes/ventas-por-cliente/'),
};

export default reporteService;
