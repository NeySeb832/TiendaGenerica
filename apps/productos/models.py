# apps/productos/models.py

from django.db import models
from apps.proveedores.models import Proveedor


class Producto(models.Model):
    """
    Tabla: productos
    Campos: codigo (PK auto), nombre, descripcion, precio, stock, proveedor (FK)
    """
    codigo      = models.BigAutoField(primary_key=True)
    nombre      = models.CharField(max_length=100)
    descripcion = models.CharField(max_length=200, blank=True, default='')
    precio      = models.DecimalField(max_digits=10, decimal_places=2)
    stock       = models.IntegerField(default=0)
    proveedor   = models.ForeignKey(
        Proveedor,
        on_delete=models.PROTECT,
        db_column='nit_proveedor',
    )

    class Meta:
        db_table = 'productos'

    def __str__(self):
        return f'{self.nombre} (#{self.codigo})'
