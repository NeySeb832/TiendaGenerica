# apps/productos/serializers.py

from rest_framework import serializers
from .models import Producto


class ProductoSerializer(serializers.ModelSerializer):
    """Para GET — leer y listar."""
    nombre_proveedor = serializers.CharField(source='proveedor.nombre', read_only=True)

    class Meta:
        model  = Producto
        fields = ['codigo', 'nombre', 'descripcion', 'precio', 'stock',
                  'proveedor', 'nombre_proveedor']


class ProductoCreateSerializer(serializers.ModelSerializer):
    """Para POST — crear."""
    class Meta:
        model  = Producto
        fields = ['nombre', 'descripcion', 'precio', 'stock', 'proveedor']


class ProductoUpdateSerializer(serializers.ModelSerializer):
    """Para PUT — actualizar."""
    class Meta:
        model  = Producto
        fields = ['nombre', 'descripcion', 'precio', 'stock', 'proveedor']
