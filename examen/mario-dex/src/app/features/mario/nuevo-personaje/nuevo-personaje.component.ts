import { Component, inject, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MarioService } from '../../../core/mario.service';
import { DatosPersonaje } from '../../../core/personaje.model';


@Component({
    selector: 'app-nuevo-personaje',
    standalone: true,
    imports: [FormsModule],
    templateUrl: './nuevo-personaje.component.html',
    //styleUrl: './nuevo-personaje.component.css',
})

export class NuevoPersonajeComponent{
    private servicio = inject(MarioService);
    guardado = output<void>();
    cancelado = output<void>();

    tipos = ['Héroe', 'Villano'];
    datos: DatosPersonaje = { nombre: '', tipo: '', nivelPoder: 1 };

    onGuardar(f: NgForm){
        if(f.invalid) return;
        this.servicio.agregarPersonaje({ ...this.datos });
        f.resetForm();
        this.guardado.emit();
    }
}
