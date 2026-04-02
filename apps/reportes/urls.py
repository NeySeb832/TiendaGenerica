# apps/reportes/urls.py

from django.urls import path
from .views import (
    ReporteVentasView,
    ReporteInventarioView,
    ReporteVentasPorClienteView,
)

urlpatterns = [
    path('ventas/',            ReporteVentasView.as_view(),           name='reporte-ventas'),
    path('inventario/',        ReporteInventarioView.as_view(),        name='reporte-inventario'),
    path('ventas-por-cliente/', ReporteVentasPorClienteView.as_view(), name='reporte-ventas-cliente'),
]
