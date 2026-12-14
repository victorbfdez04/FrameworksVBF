import { Component, inject } from '@angular/core';
import { LigaService } from '../services/liga.service';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-arbitros',
  templateUrl: './arbitros.html',
  styleUrl: './arbitros.css'
})
export class ArbitrosComponent {
  private ligaService = inject(LigaService);

  get arbitros() {
    return this.ligaService.arbitros;
  }
}
