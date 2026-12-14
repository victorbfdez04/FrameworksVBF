import { Component, inject } from '@angular/core';
import { UsuariosService } from '../services/usuarios.service';
import { PartidosComponent } from '../partidos/partidos';
import { EquiposComponent } from '../equipos/equipos';
import { ArbitrosComponent } from '../arbitros/arbitros';
import { ClasificacionesComponent } from '../clasificaciones/clasificaciones';
import { NoticiasComponent } from '../noticias/noticias';

@Component({
  standalone: true,
  imports: [
    PartidosComponent,
    EquiposComponent,
    ArbitrosComponent,
    ClasificacionesComponent,
    NoticiasComponent
  ],
  selector: 'app-index-administrador',
  templateUrl: './index-administrador.html',
  styleUrl: './index-administrador.css'
})
export class IndexAdministradorComponent {
  private usuariosService = inject(UsuariosService);

  get usuario() {
    return this.usuariosService.usuarioActivo;
  }
}
