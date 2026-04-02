# apps/productos/urls.py

from django.urls import path
from .views import ProductoListCreateView, ProductoDetailView

urlpatterns = [
    path('',              ProductoListCreateView.as_view(), name='producto-list-create'),
    path('<int:codigo>/', ProductoDetailView.as_view(),    name='producto-detail'),
]
