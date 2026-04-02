# apps/clientes/views.py

from rest_framework.views       import APIView
from rest_framework.response    import Response
from rest_framework             import status
from rest_framework.permissions import IsAuthenticated

from .models      import Cliente
from .serializers import (
    ClienteSerializer,
    ClienteCreateSerializer,
    ClienteUpdateSerializer,
)


class ClienteListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Lista todos los clientes."""
        clientes = Cliente.objects.all().order_by('nombre')
        return Response(
            ClienteSerializer(clientes, many=True).data,
            status=status.HTTP_200_OK
        )

    def post(self, request):
        """HU-006: Crear nuevo cliente."""
        serializer = ClienteCreateSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {'mensaje': 'Cliente Creado'},
                status=status.HTTP_201_CREATED
            )
        return Response(
            {'error': 'Faltan datos del cliente', 'detalle': serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )


class ClienteDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def _get_cliente(self, cedula):
        try:
            return Cliente.objects.get(cedula=cedula)
        except Cliente.DoesNotExist:
            return None

    def get(self, request, cedula):
        """HU-007: Consultar cliente por cédula."""
        cliente = self._get_cliente(cedula)
        if not cliente:
            return Response(
                {'error': 'Cliente Inexistente'},
                status=status.HTTP_404_NOT_FOUND
            )
        return Response(
            ClienteSerializer(cliente).data,
            status=status.HTTP_200_OK
        )

    def put(self, request, cedula):
        """HU-008: Actualizar cliente."""
        cliente = self._get_cliente(cedula)
        if not cliente:
            return Response(
                {'error': 'Cédula Errada'},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = ClienteUpdateSerializer(
            cliente, data=request.data, partial=True
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {'mensaje': 'Datos del Cliente Actualizados'},
                status=status.HTTP_200_OK
            )
        return Response(
            {'error': 'Datos faltantes', 'detalle': serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, cedula):
        """HU-009: Eliminar cliente."""
        cliente = self._get_cliente(cedula)
        if not cliente:
            return Response(
                {'error': 'Cédula Errada'},
                status=status.HTTP_404_NOT_FOUND
            )
        cliente.delete()
        return Response(
            {'mensaje': 'Datos del Cliente Borrados'},
            status=status.HTTP_200_OK
        )