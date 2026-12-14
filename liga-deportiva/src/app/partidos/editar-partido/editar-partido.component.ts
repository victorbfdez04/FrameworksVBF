import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { type Partido } from '../../models/partido.model';
import { PartidosService } from '../../services/partidos.service';
import { LigaService } from '../../services/liga.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  selector: 'app-editar-partido',
  templateUrl: './editar-partido.component.html',
  styleUrl: './editar-partido.component.css'
})
export class EditarPartidoComponent {
  @Input({ required: true }) partido!: Partido;
  @Output() cerrar = new EventEmitter<void>();
  mensajeError = '';
  guardando = false;
  private partidosService = inject(PartidosService);
  private ligaService = inject(LigaService);
  get arbitros() { return this.ligaService.arbitros; }
  cerrarModal() { this.cerrar.emit(); }

  async alGuardar(): Promise<void> {
    this.mensajeError = '';
    if (this.partido.golesLocal !== null && this.partido.golesVisitante !== null) this.partido.estado = 'finalizado';
    this.guardando = true;
    try {
      await firstValueFrom(this.partidosService.actualizarPartido(this.partido));
      this.cerrar.emit();
    } catch {
      this.mensajeError = 'No se han podido guardar los cambios.';
    } finally { this.guardando = false; }
  }
}
