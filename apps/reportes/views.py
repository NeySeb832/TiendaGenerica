# apps/reportes/views.py

from rest_framework.views       import APIView
from rest_framework.response    import Response
from rest_framework             import status
from rest_framework.permissions import IsAuthenticated
from django.db.models           import Sum, Count, F

from apps.ventas.models   import Venta, DetalleVenta
from apps.productos.models import Producto


class ReporteVentasView(APIView):
    """HU-021: Reporte de ventas — lista todas las ventas con cliente y total."""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        ventas = (
            Venta.objects
            .select_related('cliente')
            .all()
            .order_by('-fecha', '-numero')
        )
        data = [
            {
                'numero':         v.numero,
                'fecha':          str(v.fecha),
                'cedula_cliente': v.cliente.cedula,
                'nombre_cliente': v.cliente.nombre,
                'total':          str(v.total),
            }
            for v in ventas
        ]
        return Response(data, status=status.HTTP_200_OK)


class ReporteInventarioView(APIView):
    """HU-022: Reporte de inventario — productos con stock y valor total."""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        productos = (
            Producto.objects
            .select_related('proveedor')
            .all()
            .order_by('nombre')
        )
        data = [
            {
                'codigo':           p.codigo,
                'nombre':           p.nombre,
                'precio':           str(p.precio),
                'stock':            p.stock,
                'valor_inventario': str(p.precio * p.stock),
                'proveedor':        p.proveedor.nombre,
            }
            for p in productos
        ]
        return Response(data, status=status.HTTP_200_OK)


class ReporteVentasPorClienteView(APIView):
    """HU-023: Reporte de ventas agrupadas por cliente."""
    permission_classes = [IsAuthenticated]

    def get(self, request):
        datos = (
            Venta.objects
            .values(
                cedula=F('cliente__cedula'),
                nombre=F('cliente__nombre'),
            )
            .annotate(
                total_compras=Sum('total'),
                num_ventas=Count('numero'),
            )
            .order_by('-total_compras')
        )
        data = [
            {
                'cedula':         d['cedula'],
                'nombre':         d['nombre'],
                'num_ventas':     d['num_ventas'],
                'total_compras':  str(d['total_compras']),
            }
            for d in datos
        ]
        return Response(data, status=status.HTTP_200_OK)
