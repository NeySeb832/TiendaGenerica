# apps/usuarios/models.py

from django.db import models
from django.contrib.auth.hashers import make_password, check_password as django_check_password


class Usuario(models.Model):
    cedula     = models.BigIntegerField(primary_key=True)
    nombre     = models.CharField(max_length=100)
    correo     = models.CharField(max_length=100)
    usuario    = models.CharField(max_length=50, unique=True)
    contrasena = models.CharField(max_length=255)
    activo     = models.BooleanField(default=True)

    class Meta:
        db_table = 'usuarios'

    # ── Requerido por DRF para autenticación ─────────────────
    @property
    def is_authenticated(self):
        return True

    @property
    def is_anonymous(self):
        return False

    def set_password(self, raw_password):
        self.contrasena = make_password(raw_password)

    def check_password(self, raw_password):
        return django_check_password(raw_password, self.contrasena)

    def __str__(self):
        return f'{self.usuario} — {self.nombre}'