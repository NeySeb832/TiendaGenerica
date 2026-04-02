# apps/usuarios/urls.py

from django.urls import path
from .views import UsuarioListCreateView, UsuarioDetailView

urlpatterns = [
    # GET  /api/usuarios/         → listar
    # POST /api/usuarios/         → crear (HU-002)
    path('', UsuarioListCreateView.as_view(), name='usuario-list-create'),

    # GET    /api/usuarios/12345/ → consultar (HU-003)
    # PUT    /api/usuarios/12345/ → actualizar (HU-004)
    # DELETE /api/usuarios/12345/ → eliminar (HU-005)
    path('<int:cedula>/', UsuarioDetailView.as_view(), name='usuario-detail'),
]