# apps/clientes/urls.py

from django.urls import path
from .views import ClienteListCreateView, ClienteDetailView

urlpatterns = [
    path('',             ClienteListCreateView.as_view(), name='cliente-list-create'),
    path('<int:cedula>/', ClienteDetailView.as_view(),    name='cliente-detail'),
]