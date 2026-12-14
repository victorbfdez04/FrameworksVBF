import { Component, inject } from '@angular/core';
import { LigaService } from '../services/liga.service';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-equipos',
  templateUrl: './equipos.html',
  styleUrl: './equipos.css'
})
export class EquiposComponent {
  private ligaService = inject(LigaService);

  get equipos() {
    return this.ligaService.equipos;
  }
}
