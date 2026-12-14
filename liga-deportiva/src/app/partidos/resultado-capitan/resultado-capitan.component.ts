import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { type Partido } from '../../models/partido.model';
import { PartidosService } from '../../services/partidos.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  selector: 'app-resultado-capitan',
  templateUrl: './resultado-capitan.component.html',
  styleUrl: './resultado-capitan.component.css'
})
export class ResultadoCapitanComponent {
  @Input({ required: true }) partido!: Partido;
  @Input({ required: true }) equipoCapitan!: string;
  @Output() cerrar = new EventEmitter<void>();
  golesLocal = 0;
  golesVisitante = 0;
  mensajeError = '';
  guardando = false;
  private partidosService = inject(PartidosService);
  cerrarModal() { this.cerrar.emit(); }

  async alEnviarResultado(): Promise<void> {
    this.mensajeError = '';
    if (!Number.isInteger(this.golesLocal) || !Number.isInteger(this.golesVisitante) || this.golesLocal < 0 || this.golesVisitante < 0) {
      this.mensajeError = 'Introduce resultados válidos (números enteros iguales o superiores a cero).'; return;
    }
    this.guardando = true;
    try {
      const respuesta: any = await firstValueFrom(this.partidosService.registrarResultadoCapitan(
        this.partido.id, this.equipoCapitan, this.golesLocal, this.golesVisitante
      ));
      if (respuesta?.estado === 'pendiente_revision') this.mensajeError = 'Los resultados no coinciden. El administrador deberá revisar el partido.';
      this.cerrar.emit();
    } catch (error: any) {
      this.mensajeError = error?.error?.mensaje || 'No se ha podido registrar el resultado.';
    } finally { this.guardando = false; }
  }
}
