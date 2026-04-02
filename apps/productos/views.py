# apps/productos/views.py

from rest_framework.views       import APIView
from rest_framework.response    import Response
from rest_framework             import status
from rest_framework.permissions import IsAuthenticated

from .models      import Producto
from .serializers import (
    ProductoSerializer,
    ProductoCreateSerializer,
    ProductoUpdateSerializer,
)


class ProductoListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Lista todos los productos."""
        productos = Producto.objects.select_related('proveedor').all().order_by('nombre')
        return Response(
            ProductoSerializer(productos, many=True).data,
            status=status.HTTP_200_OK
        )

    def post(self, request):
        """HU-014: Crear nuevo producto."""
        serializer = ProductoCreateSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {'mensaje': 'Producto Creado'},
                status=status.HTTP_201_CREATED
            )
        return Response(
            {'error': 'Faltan datos del producto', 'detalle': serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )


class ProductoDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def _get_producto(self, codigo):
        try:
            return Producto.objects.select_related('proveedor').get(codigo=codigo)
        except Producto.DoesNotExist:
            return None

    def get(self, request, codigo):
        """HU-015: Consultar producto por código."""
        producto = self._get_producto(codigo)
        if not producto:
            return Response(
                {'error': 'Producto Inexistente'},
                status=status.HTTP_404_NOT_FOUND
            )
        return Response(
            ProductoSerializer(producto).data,
            status=status.HTTP_200_OK
        )

    def put(self, request, codigo):
        """HU-016: Actualizar producto."""
        producto = self._get_producto(codigo)
        if not producto:
            return Response(
                {'error': 'Código Errado'},
                status=status.HTTP_404_NOT_FOUND
            )
        serializer = ProductoUpdateSerializer(
            producto, data=request.data, partial=True
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {'mensaje': 'Datos del Producto Actualizados'},
                status=status.HTTP_200_OK
            )
        return Response(
            {'error': 'Datos faltantes', 'detalle': serializer.errors},
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, codigo):
        """HU-017: Eliminar producto."""
        producto = self._get_producto(codigo)
        if not producto:
            return Response(
                {'error': 'Código Errado'},
                status=status.HTTP_404_NOT_FOUND
            )
        producto.delete()
        return Response(
            {'mensaje': 'Datos del Producto Borrados'},
            status=status.HTTP_200_OK
        )
