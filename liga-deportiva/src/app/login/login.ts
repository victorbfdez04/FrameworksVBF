import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { UsuariosService } from '../services/usuarios.service';

@Component({
  standalone: true,
  imports: [FormsModule, RouterLink],
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  usuarioIngresado = '';
  contrasenaIngresada = '';
  mensajeError = '';
  cargando = false;

  private usuariosService = inject(UsuariosService);
  private router = inject(Router);

  async alIniciarSesion(): Promise<void> {
    this.mensajeError = '';
    if (!this.usuarioIngresado.trim() || !this.contrasenaIngresada) {
      this.mensajeError = 'Introduce el usuario y la contraseña.';
      return;
    }

    this.cargando = true;
    try {
      const usuario = await firstValueFrom(
        this.usuariosService.iniciarSesion(this.usuarioIngresado.trim(), this.contrasenaIngresada)
      );
      this.usuariosService.guardarSesion(usuario);
      const tipo = String(usuario.tipo).toLowerCase();
      if (tipo === 'admin') await this.router.navigate(['/index_administrador']);
      else if (tipo === 'capitan' || tipo === 'capitán') await this.router.navigate(['/index_capitan']);
      else if (tipo === 'arbitro' || tipo === 'árbitro') await this.router.navigate(['/index_arbitro']);
      else await this.router.navigate(['/index_usuario']);
    } catch (error: any) {
      this.mensajeError = error?.status === 401
        ? 'Usuario o contraseña incorrectos.'
        : 'No se pudo conectar con el servidor. Comprueba que el backend esté iniciado.';
    } finally {
      this.cargando = false;
    }
  }
}
