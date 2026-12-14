import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LigaService } from '../services/liga.service';

@Component({
  standalone: true,
  imports: [DatePipe],
  selector: 'app-noticias',
  templateUrl: './noticias.html',
  styleUrl: './noticias.css'
})
export class NoticiasComponent {
  private ligaService = inject(LigaService);

  get noticias() {
    return this.ligaService.noticias;
  }
}
