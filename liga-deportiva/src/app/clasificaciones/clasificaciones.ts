import { Component, inject } from '@angular/core';
import { LigaService } from '../services/liga.service';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-clasificaciones',
  templateUrl: './clasificaciones.html',
  styleUrl: './clasificaciones.css'
})
export class ClasificacionesComponent {
  private ligaService = inject(LigaService);

  get clasificaciones() {
    return this.ligaService.clasificaciones;
  }
}
