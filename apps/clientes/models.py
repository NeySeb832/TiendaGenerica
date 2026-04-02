# apps/clientes/models.py

from django.db import models

class Cliente(models.Model):
    """
    Tabla: clientes
    Campos: cedula, nombre, dirección, teléfono, correo
    """
    cedula    = models.BigIntegerField(primary_key=True)
    nombre    = models.CharField(max_length=100)
    direccion = models.CharField(max_length=150)
    telefono  = models.CharField(max_length=20)
    correo    = models.CharField(max_length=100)

    class Meta:
        db_table = 'clientes'

    def __str__(self):
        return f'{self.nombre} ({self.cedula})'