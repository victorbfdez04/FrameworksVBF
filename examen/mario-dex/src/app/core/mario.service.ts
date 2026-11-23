import { Injectable, signal } from '@angular/core';
import { DatosPersonaje, Personaje } from './personaje.model';

@Injectable({
  providedIn: 'root'
})
export class MarioService {

  private personajes = signal<Personaje[]>([
    {id: '1', nombre: 'Daisy', tipo: 'Héroe', nivelPoder: 69},
    {id: '2', nombre: 'Peach', tipo: 'Héroe', nivelPoder: 67},
    {id: '3', nombre: 'Planta Piraña', tipo: 'Villano', nivelPoder: 99},
  ]);

  todosLosPersonajes = this.personajes.asReadonly();
  agregarPersonaje(datos: DatosPersonaje){
    const nuevo: Personaje = { ...datos, id: Math.random().toString() 
    };
    this.personajes.update((anteriores) => [ ...anteriores, nuevo]);
  }
}
