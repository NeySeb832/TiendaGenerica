# apps/proveedores/models.py

from django.db import models

class Proveedor(models.Model):
    """
    Tabla: proveedores
    Campos: NIT, nombre, dirección, teléfono, ciudad
    """
    nit       = models.BigIntegerField(primary_key=True)
    nombre    = models.CharField(max_length=100)
    direccion = models.CharField(max_length=150)
    telefono  = models.CharField(max_length=20)
    ciudad    = models.CharField(max_length=80)

    class Meta:
        db_table = 'proveedores'

    def __str__(self):
        return f'{self.nombre} (NIT: {self.nit})'