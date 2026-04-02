# apps/ventas/views.py

from decimal import Decimal

from rest_framework.views       import APIView
from rest_framework.response    import Response
from rest_framework             import status
from rest_framework.permissions import IsAuthenticated
from django.db                  import transaction

from apps.clientes.models  import Cliente
from apps.productos.models import Producto

from .models       import Venta, DetalleVenta
from .serializers  import VentaSerializer, VentaCreateSerializer


class VentaListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """Lista todas las ventas (encabezado sin detalles)."""
        ventas = Venta.objects.select_related('cliente').all().order_by('-numero')
        return Response(
            VentaSerializer(ventas, many=True).data,
            status=status.HTTP_200_OK
        )

    @transaction.atomic
    def post(self, request):
        """HU-018: Crear nueva venta con sus detalles."""
        serializer = VentaCreateSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {'error': 'Datos inválidos', 'detalle': serializer.errors},
                status=status.HTTP_400_BAD_REQUEST
            )

        data = serializer.validated_data

        # Validar cliente
        try:
            cliente = Cliente.objects.get(cedula=data['cedula_cliente'])
        except Cliente.DoesNotExist:
            return Response(
                {'error': 'Cliente Inexistente'},
                status=status.HTTP_404_NOT_FOUND
            )

        # Validar que vengan detalles
        if not data['detalles']:
            return Response(
                {'error': 'La venta debe tener al menos un producto'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Crear encabezado de venta
        venta = Venta.objects.create(cliente=cliente, total=Decimal('0'))

        total = Decimal('0')
        for item in data['detalles']:
            try:
                producto = Producto.objects.get(codigo=item['codigo_producto'])
            except Producto.DoesNotExist:
                raise ValueError(f"Producto {item['codigo_producto']} no existe")

            cantidad        = item['cantidad']
            precio_unitario = producto.precio
            subtotal        = precio_unitario * cantidad

            if producto.stock < cantidad:
                return Response(
                    {'error': f'Stock insuficiente para "{producto.nombre}" (disponible: {producto.stock})'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            DetalleVenta.objects.create(
                venta=venta,
                producto=producto,
                cantidad=cantidad,
                precio_unitario=precio_unitario,
                subtotal=subtotal,
            )

            # Descontar stock
            producto.stock -= cantidad
            producto.save()

            total += subtotal

        venta.total = total
        venta.save()

        return Response(
            {'mensaje': 'Venta Creada', 'numero': venta.numero, 'total': str(total)},
            status=status.HTTP_201_CREATED
        )


class VentaDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def _get_venta(self, numero):
        try:
            return Venta.objects.select_related('cliente').prefetch_related(
                'detalles__producto'
            ).get(numero=numero)
        except Venta.DoesNotExist:
            return None

    def get(self, request, numero):
        """HU-019: Consultar venta por número (con detalles)."""
        venta = self._get_venta(numero)
        if not venta:
            return Response(
                {'error': 'Venta Inexistente'},
                status=status.HTTP_404_NOT_FOUND
            )
        return Response(
            VentaSerializer(venta).data,
            status=status.HTTP_200_OK
        )

    def delete(self, request, numero):
        """HU-020: Eliminar venta."""
        venta = self._get_venta(numero)
        if not venta:
            return Response(
                {'error': 'Venta Inexistente'},
                status=status.HTTP_404_NOT_FOUND
            )
        venta.delete()
        return Response(
            {'mensaje': 'Venta Eliminada'},
            status=status.HTTP_200_OK
        )
