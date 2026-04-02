# apps/ventas/urls.py

from django.urls import path
from .views import VentaListCreateView, VentaDetailView

urlpatterns = [
    path('',               VentaListCreateView.as_view(), name='venta-list-create'),
    path('<int:numero>/',  VentaDetailView.as_view(),     name='venta-detail'),
]
