import { Component, signal } from '@angular/core';
import { ListarPersonajesComponent } from '../listar-personajes/listar-personajes.component';
import { NuevoPersonajeComponent } from '../nuevo-personaje/nuevo-personaje.component';

@Component({
    selector: 'app-mario-page',
    standalone: true,
    imports: [ListarPersonajesComponent, NuevoPersonajeComponent],
    templateUrl: './mario-page.component.html',
    styleUrl: './mario-page.component.css',
})
export class MarioPageComponent{
    modalAbierto = signal(false);
    abrirModal() { this.modalAbierto.set(true); }
    cerrarModal() { this.modalAbierto.set(false); }
}