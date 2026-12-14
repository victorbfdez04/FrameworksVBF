import { Component, Output, EventEmitter, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { PartidosService } from '../../services/partidos.service';
import { LigaService } from '../../services/liga.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  selector: 'app-nuevo-partido',
  templateUrl: './nuevo-partido.component.html',
  styleUrl: './nuevo-partido.component.css'
})
export class NuevoPartidoComponent {
  @Output() cerrar = new EventEmitter<void>();
  deporteSeleccionado = 'Baloncesto';
  equipoLocalSeleccionado = '';
  equipoVisitanteSeleccionado = '';
  fechaIngresada = '';
  ubicacionIngresada = 'Pabellón del Instituto';
  arbitroSeleccionado = '';
  mensajeError = '';
  guardando = false;
  private partidosService = inject(PartidosService);
  private ligaService = inject(LigaService);

  get equiposFiltrados() { return this.ligaService.equipos.filter(e => e.deporte === this.deporteSeleccionado); }
  get arbitrosFiltrados() { return this.ligaService.arbitros.filter(a => a.deporte === this.deporteSeleccionado); }
  cerrarModal() { this.cerrar.emit(); }

  async alEnviar(): Promise<void> {
    this.mensajeError = '';
    if (!this.equipoLocalSeleccionado || !this.equipoVisitanteSeleccionado || !this.fechaIngresada || !this.arbitroSeleccionado || !this.ubicacionIngresada.trim()) {
      this.mensajeError = 'Por favor, completa todos los campos.'; return;
    }
    if (this.equipoLocalSeleccionado === this.equipoVisitanteSeleccionado) {
      this.mensajeError = 'El equipo local y el visitante no pueden ser el mismo.'; return;
    }
    this.guardando = true;
    try {
      await firstValueFrom(this.partidosService.agregarPartido({
        deporte: this.deporteSeleccionado,
        equipoLocal: this.equipoLocalSeleccionado,
        equipoVisitante: this.equipoVisitanteSeleccionado,
        fecha: this.fechaIngresada,
        ubicacion: this.ubicacionIngresada.trim(),
        arbitro: this.arbitroSeleccionado,
        golesLocal: null,
        golesVisitante: null,
        estado: 'pendiente'
      }));
      this.cerrar.emit();
    } catch {
      this.mensajeError = 'No se ha podido guardar el partido en la base de datos.';
    } finally { this.guardando = false; }
  }
}
