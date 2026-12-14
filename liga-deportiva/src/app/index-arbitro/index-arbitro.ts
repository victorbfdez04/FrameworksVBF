import { Component, inject } from '@angular/core';
import { UsuariosService } from '../services/usuarios.service';
import { PartidosComponent } from '../partidos/partidos';
import { ClasificacionesComponent } from '../clasificaciones/clasificaciones';
import { NoticiasComponent } from '../noticias/noticias';

@Component({
  standalone: true,
  imports: [PartidosComponent, ClasificacionesComponent, NoticiasComponent],
  selector: 'app-index-arbitro',
  templateUrl: './index-arbitro.html',
  styleUrl: './index-arbitro.css'
})
export class IndexArbitroComponent {
  private usuariosService = inject(UsuariosService);

  get nombreArbitro(): string {
    return this.usuariosService.usuarioActivo?.nombre || '';
  }

  get usuarioArbitro(): string {
    return this.usuariosService.usuarioActivo?.usuario || '';
  }
}
