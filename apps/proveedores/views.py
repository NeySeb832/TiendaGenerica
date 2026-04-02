# apps/proveedores/views.py

from rest_framework.views       import APIView
from rest_framework.response    import Response
from rest_framework             import status
from rest_framework.permissions import IsAuthenticated

from .models      import Proveedor
from .serializers import (
    ProveedorSerializer,
    ProveedorCreateSerializer,
    ProveedorUpdateSerializer,
)


class ProveedorListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Lista todos los proveedores."""
        proveedores = Proveedor.objects.all().order_by('nombre')
        return Response(
            ProveedorSerializer(proveedores, many=True).data,
            status=status.HTTP_200_OK
        )

    def post(self, request):
        """HU-010: Crear nuevo proveedor."""
        serializer = ProveedorCreateSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {'mensaje': 'Proveedor Creado'},
                status=status.HTTP_201_CREATED
            )
        return Response(
            {'error': 'Faltan datos del proveedor', 'detalle': serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )


class ProveedorDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def _get_proveedor(self, nit):
        try:
            return Proveedor.objects.get(nit=nit)
        except Proveedor.DoesNotExist:
            return None

    def get(self, request, nit):
        """HU-011: Consultar proveedor por NIT."""
        proveedor = self._get_proveedor(nit)
        if not proveedor:
            return Response(
                {'error': 'Proveedor Inexistente'},
                status=status.HTTP_404_NOT_FOUND
            )
        return Response(
            ProveedorSerializer(proveedor).data,
            status=status.HTTP_200_OK
        )

    def put(self, request, nit):
        """HU-012: Actualizar proveedor."""
        proveedor = self._get_proveedor(nit)
        if not proveedor:
            return Response(
                {'error': 'NIT Errado'},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = ProveedorUpdateSerializer(
            proveedor, data=request.data, partial=True
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {'mensaje': 'Datos del Proveedor Actualizados'},
                status=status.HTTP_200_OK
            )
        return Response(
            {'error': 'Datos faltantes', 'detalle': serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, nit):
        """HU-013: Eliminar proveedor."""
        proveedor = self._get_proveedor(nit)
        if not proveedor:
            return Response(
                {'error': 'NIT Errado'},
                status=status.HTTP_404_NOT_FOUND
            )
        proveedor.delete()
        return Response(
            {'mensaje': 'Datos del Proveedor Borrados'},
            status=status.HTTP_200_OK
        )