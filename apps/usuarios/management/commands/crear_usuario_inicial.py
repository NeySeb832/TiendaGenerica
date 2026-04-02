# apps/usuarios/management/commands/crear_usuario_inicial.py

from django.core.management.base import BaseCommand
from apps.usuarios.models import Usuario


class Command(BaseCommand):
    help = 'Crea el usuario admininicial con contraseña admin123456'

    def handle(self, *args, **kwargs):
        if Usuario.objects.filter(usuario='admininicial').exists():
            self.stdout.write(self.style.WARNING(
                'El usuario admininicial ya existe.'
            ))
            return

        u = Usuario(
            cedula=1000000000,
            nombre='Administrador Inicial',
            correo='admin@tienda.com',
            usuario='admininicial',
            activo=True,
        )
        u.set_password('admin123456')
        u.save()

        self.stdout.write(self.style.SUCCESS('✅ Usuario admininicial creado.'))
        self.stdout.write('   usuario:    admininicial')
        self.stdout.write('   contraseña: admin123456')