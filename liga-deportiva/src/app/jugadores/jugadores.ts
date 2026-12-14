import { Component, inject } from '@angular/core';
import { LigaService } from '../services/liga.service';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-jugadores',
  templateUrl: './jugadores.html',
  styleUrl: './jugadores.css'
})
export class JugadoresComponent {
  private ligaService = inject(LigaService);

  get jugadores() {
    return this.ligaService.jugadores;
  }
}
