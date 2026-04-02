# apps/usuarios/views.py

from rest_framework.views       import APIView
from rest_framework.response    import Response
from rest_framework             import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.tokens import AccessToken, RefreshToken

from .models      import Usuario
from .serializers import (
    UsuarioSerializer,
    UsuarioCreateSerializer,
    UsuarioUpdateSerializer,
    LoginSerializer,
)


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {'error': 'Datos inválidos'},
                status=status.HTTP_400_BAD_REQUEST
            )

        username = serializer.validated_data['usuario']
        password = serializer.validated_data['contrasena']

        try:
            usuario_obj = Usuario.objects.get(usuario=username, activo=True)
        except Usuario.DoesNotExist:
            return Response(
                {'error': 'Usuario o contraseña errados, intente de nuevo'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        if not usuario_obj.check_password(password):
            return Response(
                {'error': 'Usuario o contraseña errados, intente de nuevo'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        # ── Generar token con cedula como identificador ──────
        # Usamos AccessToken directamente para poder personalizarlo
        access  = AccessToken()
        refresh = RefreshToken()

        # Guardamos la cédula como "user_id" que es lo que JWT busca
        access['user_id']  = usuario_obj.cedula
        access['usuario']  = usuario_obj.usuario
        access['nombre']   = usuario_obj.nombre

        refresh['user_id'] = usuario_obj.cedula
        refresh['usuario'] = usuario_obj.usuario
        refresh['nombre']  = usuario_obj.nombre

        return Response({
            'mensaje':       'Bienvenido',
            'access_token':  str(access),
            'refresh_token': str(refresh),
            'usuario': {
                'cedula':  usuario_obj.cedula,
                'nombre':  usuario_obj.nombre,
                'usuario': usuario_obj.usuario,
            }
        }, status=status.HTTP_200_OK)


class UsuarioListCreateView(APIView):
    permission_classes = [IsAuthenticated]  # temporal para pruebas

    def get(self, request):
        usuarios = Usuario.objects.filter(activo=True).order_by('nombre')
        serializer = UsuarioSerializer(usuarios, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = UsuarioCreateSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {'mensaje': 'Usuario Creado'},
                status=status.HTTP_201_CREATED
            )
        return Response(
            {'error': 'Faltan datos del usuario', 'detalle': serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )


class UsuarioDetailView(APIView):
    permission_classes = [IsAuthenticated]  # temporal para pruebas

    def _get_usuario(self, cedula):
        try:
            return Usuario.objects.get(cedula=cedula, activo=True)
        except Usuario.DoesNotExist:
            return None

    def get(self, request, cedula):
        usuario_obj = self._get_usuario(cedula)
        if not usuario_obj:
            return Response(
                {'error': 'Usuario Inexistente'},
                status=status.HTTP_404_NOT_FOUND
            )
        return Response(
            UsuarioSerializer(usuario_obj).data,
            status=status.HTTP_200_OK
        )

    def put(self, request, cedula):
        usuario_obj = self._get_usuario(cedula)
        if not usuario_obj:
            return Response(
                {'error': 'Cédula Errada'},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = UsuarioUpdateSerializer(
            usuario_obj, data=request.data, partial=True
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {'mensaje': 'Datos del Usuario Actualizados'},
                status=status.HTTP_200_OK
            )
        return Response(
            {'error': 'Datos faltantes', 'detalle': serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, cedula):
        usuario_obj = self._get_usuario(cedula)
        if not usuario_obj:
            return Response(
                {'error': 'Cédula Errada'},
                status=status.HTTP_404_NOT_FOUND
            )
        usuario_obj.activo = False
        usuario_obj.save()
        return Response(
            {'mensaje': 'Datos del Usuario Borrados'},
            status=status.HTTP_200_OK
        )