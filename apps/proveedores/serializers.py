# apps/proveedores/serializers.py

from rest_framework import serializers
from .models import Proveedor


class ProveedorSerializer(serializers.ModelSerializer):
    """Para GET — leer y listar."""
    class Meta:
        model  = Proveedor
        fields = ['nit', 'nombre', 'direccion', 'telefono', 'ciudad']


class ProveedorCreateSerializer(serializers.ModelSerializer):
    """Para POST — crear."""
    class Meta:
        model  = Proveedor
        fields = ['nit', 'nombre', 'direccion', 'telefono', 'ciudad']


class ProveedorUpdateSerializer(serializers.ModelSerializer):
    """Para PUT — actualizar."""
    class Meta:
        model  = Proveedor
        fields = ['nombre', 'direccion', 'telefono', 'ciudad']