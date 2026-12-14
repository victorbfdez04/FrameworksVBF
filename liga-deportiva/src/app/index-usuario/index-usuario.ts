import { Component, inject } from '@angular/core';
import { UsuariosService } from '../services/usuarios.service';
import { PartidosComponent } from '../partidos/partidos';
import { ClasificacionesComponent } from '../clasificaciones/clasificaciones';
import { JugadoresComponent } from '../jugadores/jugadores';
import { EquiposComponent } from '../equipos/equipos';
import { NoticiasComponent } from '../noticias/noticias';

@Component({
  standalone: true,
  imports: [
    PartidosComponent,
    ClasificacionesComponent,
    JugadoresComponent,
    EquiposComponent,
    NoticiasComponent
  ],
  selector: 'app-index-usuario',
  templateUrl: './index-usuario.html',
  styleUrl: './index-usuario.css'
})
export class IndexUsuarioComponent {
  private usuariosService = inject(UsuariosService);

  get equipoUsuario(): string {
    return this.usuariosService.usuarioActivo?.equipo || '';
  }
}
