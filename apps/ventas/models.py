# apps/ventas/models.py

from django.db import models
from apps.clientes.models  import Cliente
from apps.productos.models import Producto


class Venta(models.Model):
    """
    Tabla: ventas
    Campos: numero (PK auto), fecha, cliente (FK), total
    """
    numero  = models.BigAutoField(primary_key=True)
    fecha   = models.DateField(auto_now_add=True)
    cliente = models.ForeignKey(
        Cliente,
        on_delete=models.PROTECT,
        db_column='cedula_cliente',
    )
    total   = models.DecimalField(max_digits=12, decimal_places=2, default=0)

    class Meta:
        db_table = 'ventas'

    def __str__(self):
        return f'Venta #{self.numero} — {self.cliente.nombre}'


class DetalleVenta(models.Model):
    """
    Tabla: detalle_ventas
    Campos: id (auto), venta (FK), producto (FK), cantidad, precio_unitario, subtotal
    """
    venta           = models.ForeignKey(
        Venta,
        on_delete=models.CASCADE,
        related_name='detalles',
    )
    producto        = models.ForeignKey(
        Producto,
        on_delete=models.PROTECT,
        db_column='codigo_producto',
    )
    cantidad        = models.IntegerField()
    precio_unitario = models.DecimalField(max_digits=10, decimal_places=2)
    subtotal        = models.DecimalField(max_digits=12, decimal_places=2)

    class Meta:
        db_table = 'detalle_ventas'

    def __str__(self):
        return f'Detalle venta #{self.venta_id} — producto #{self.producto_id}'
