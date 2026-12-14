import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UsuariosService } from '../services/usuarios.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  private usuariosService = inject(UsuariosService);
  private router = inject(Router);

  get usuarioActivo() {
    return this.usuariosService.usuarioActivo;
  }

  alCerrarSesion() {
    this.usuariosService.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
