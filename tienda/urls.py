# tienda/urls.py

from django.contrib import admin
from django.urls    import path, include
from rest_framework_simplejwt.views import TokenRefreshView
from apps.usuarios.views import LoginView

urlpatterns = [
    path('admin/', admin.site.urls),

    # AUTH
    path('api/auth/login/',   LoginView.as_view(),        name='login'),
    path('api/auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Módulos
    #Sprint 1
    path('api/usuarios/',  include('apps.usuarios.urls')),

    # Sprint 2
    path('api/clientes/',    include('apps.clientes.urls')),

    # Sprint 3
    path('api/proveedores/', include('apps.proveedores.urls')),

    # Sprint 4:
    path('api/productos/',   include('apps.productos.urls')),

    # Sprint 5:
    path('api/ventas/',      include('apps.ventas.urls')),
    path('api/reportes/',    include('apps.reportes.urls')),
]
