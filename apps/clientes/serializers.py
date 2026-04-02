# apps/clientes/serializers.py

from rest_framework import serializers
from .models import Cliente


class ClienteSerializer(serializers.ModelSerializer):
    """Para GET — leer y listar."""
    class Meta:
        model  = Cliente
        fields = ['cedula', 'nombre', 'direccion', 'telefono', 'correo']


class ClienteCreateSerializer(serializers.ModelSerializer):
    """Para POST — crear."""
    class Meta:
        model  = Cliente
        fields = ['cedula', 'nombre', 'direccion', 'telefono', 'correo']


class ClienteUpdateSerializer(serializers.ModelSerializer):
    """Para PUT — actualizar."""
    class Meta:
        model  = Cliente
        fields = ['nombre', 'direccion', 'telefono', 'correo']