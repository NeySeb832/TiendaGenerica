# apps/ventas/serializers.py

from rest_framework import serializers
from .models import Venta, DetalleVenta


class DetalleVentaSerializer(serializers.ModelSerializer):
    """Para leer detalles (GET)."""
    nombre_producto = serializers.CharField(source='producto.nombre', read_only=True)

    class Meta:
        model  = DetalleVenta
        fields = ['producto', 'nombre_producto', 'cantidad', 'precio_unitario', 'subtotal']


class DetalleVentaInputSerializer(serializers.Serializer):
    """Para recibir líneas en el POST de creación."""
    codigo_producto = serializers.IntegerField()
    cantidad        = serializers.IntegerField(min_value=1)


class VentaSerializer(serializers.ModelSerializer):
    """Para GET — leer con detalles."""
    nombre_cliente = serializers.CharField(source='cliente.nombre', read_only=True)
    detalles       = DetalleVentaSerializer(many=True, read_only=True)

    class Meta:
        model  = Venta
        fields = ['numero', 'fecha', 'cliente', 'nombre_cliente', 'total', 'detalles']


class VentaCreateSerializer(serializers.Serializer):
    """Para POST — crear venta con sus detalles."""
    cedula_cliente = serializers.IntegerField()
    detalles       = DetalleVentaInputSerializer(many=True)
