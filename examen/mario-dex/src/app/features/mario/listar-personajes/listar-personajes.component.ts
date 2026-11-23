import { Component, inject } from '@angular/core';
import { MarioService } from '../../../core/mario.service';

@Component({
    selector: 'app-listar-personajes',
    standalone: true,
    imports: [],
    templateUrl: './listar-personajes.component.html',
    //styleUrl: './listar-personajes.component.css',
})
export class ListarPersonajesComponent {
    private servicio = inject(MarioService);
    personajes = this.servicio.todosLosPersonajes;
}
