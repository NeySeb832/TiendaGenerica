# apps/usuarios/authentication.py

from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError
from rest_framework.exceptions import AuthenticationFailed
from .models import Usuario


class CustomJWTAuthentication(JWTAuthentication):
    """
    Autenticación JWT personalizada que valida el token
    contra nuestro modelo Usuario en vez del modelo de Django.
    """

    def get_user(self, validated_token):
        try:
            cedula = validated_token['user_id']
        except KeyError:
            raise InvalidToken('Token no contiene user_id')

        try:
            usuario = Usuario.objects.get(cedula=cedula, activo=True)
        except Usuario.DoesNotExist:
            raise AuthenticationFailed('Usuario no encontrado o inactivo')

        return usuario