import { Component, inject } from '@angular/core';
import { UsuariosService } from '../services/usuarios.service';
import { PartidosComponent } from '../partidos/partidos';
import { ClasificacionesComponent } from '../clasificaciones/clasificaciones';
import { JugadoresComponent } from '../jugadores/jugadores';
import { NoticiasComponent } from '../noticias/noticias';

@Component({
  standalone: true,
  imports: [
    PartidosComponent,
    ClasificacionesComponent,
    JugadoresComponent,
    NoticiasComponent
  ],
  selector: 'app-index-capitan',
  templateUrl: './index-capitan.html',
  styleUrl: './index-capitan.css'
})
export class IndexCapitanComponent {
  private usuariosService = inject(UsuariosService);

  get equipoCapitan(): string {
    return this.usuariosService.usuarioActivo?.equipo || '';
  }
}
