import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { UsuariosService } from '../services/usuarios.service';
import { LigaService } from '../services/liga.service';

@Component({
  standalone: true,
  imports: [FormsModule, RouterLink],
  selector: 'app-registro',
  templateUrl: './registro.html',
  styleUrl: './registro.css'
})
export class RegistroComponent {
  nombreIngresado = '';
  usuarioIngresado = '';
  contrasenaIngresada = '';
  tipoSeleccionado: 'normal' | 'capitan' | 'arbitro' = 'normal';
  equipoSeleccionado = 'Los Mambas 2ºDAM';
  deporteSeleccionado = 'Baloncesto';
  mensajeError = '';
  cargando = false;

  private usuariosService = inject(UsuariosService);
  private ligaService = inject(LigaService);
  private router = inject(Router);

  get equipos() { return this.ligaService.equipos; }

  async alRegistrar(): Promise<void> {
    this.mensajeError = '';
    if (!this.nombreIngresado.trim() || !this.usuarioIngresado.trim() || !this.contrasenaIngresada) {
      this.mensajeError = 'Completa todos los campos obligatorios.';
      return;
    }
    if (this.contrasenaIngresada.length < 4) {
      this.mensajeError = 'La contraseña debe tener al menos 4 caracteres.';
      return;
    }

    const datos: any = {
      nombre: this.nombreIngresado.trim(),
      usuario: this.usuarioIngresado.trim(),
      password: this.contrasenaIngresada,
      tipo: this.tipoSeleccionado
    };
    if (this.tipoSeleccionado === 'normal' || this.tipoSeleccionado === 'capitan') {
      datos.equipo = this.equipoSeleccionado;
    }
    if (this.tipoSeleccionado === 'arbitro') datos.deporte = this.deporteSeleccionado;

    this.cargando = true;
    try {
      await firstValueFrom(this.usuariosService.registrarUsuario(datos));
      await this.router.navigate(['/login'], { queryParams: { registrado: '1' } });
    } catch (error: any) {
      this.mensajeError = error?.status === 409 || error?.status === 400
        ? (error?.error?.mensaje || 'Ese nombre de usuario ya está registrado.')
        : 'No se pudo completar el registro. Comprueba la conexión con el servidor.';
    } finally {
      this.cargando = false;
    }
  }
}
