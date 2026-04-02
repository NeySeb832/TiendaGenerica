# apps/usuarios/serializers.py

from rest_framework import serializers
from .models import Usuario


class UsuarioSerializer(serializers.ModelSerializer):
    """
    Usado para GET (leer/listar).
    NUNCA expone la contraseña en las respuestas.
    """
    class Meta:
        model  = Usuario
        fields = ['cedula', 'nombre', 'correo', 'usuario', 'activo']


class UsuarioCreateSerializer(serializers.ModelSerializer):
    """
    Usado para POST (crear usuario).
    Recibe la contraseña en texto plano y la hashea antes de guardar.
    """
    contrasena = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model  = Usuario
        fields = ['cedula', 'nombre', 'correo', 'usuario', 'contrasena']

    def create(self, validated_data):
        usuario_obj = Usuario(**validated_data)
        usuario_obj.set_password(validated_data['contrasena'])
        usuario_obj.save()
        return usuario_obj


class UsuarioUpdateSerializer(serializers.ModelSerializer):
    """
    Usado para PUT (actualizar usuario).
    La contraseña es opcional: si llega vacía no se modifica.
    """
    contrasena = serializers.CharField(
        write_only=True, required=False, allow_blank=True
    )

    class Meta:
        model  = Usuario
        fields = ['nombre', 'correo', 'usuario', 'contrasena']

    def update(self, instance, validated_data):
        raw_password = validated_data.pop('contrasena', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        if raw_password:
            instance.set_password(raw_password)
        instance.save()
        return instance


class LoginSerializer(serializers.Serializer):
    """Valida los campos del formulario de login."""
    usuario    = serializers.CharField()
    contrasena = serializers.CharField(write_only=True)