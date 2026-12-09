import { Component, signal } from '@angular/core';
import { ListadoAlumnosComponent } from './listado-alumnos/listado-alumnos.component';

@Component({
  imports: [ListadoAlumnosComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('practica-angular');
}
