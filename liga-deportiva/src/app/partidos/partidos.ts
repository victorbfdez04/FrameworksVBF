import { Component, Input, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { type Partido } from '../models/partido.model';
import { PartidosService } from '../services/partidos.service';
import { NuevoPartidoComponent } from './nuevo-partido/nuevo-partido.component';
import { EditarPartidoComponent } from './editar-partido/editar-partido.component';
import { ResultadoCapitanComponent } from './resultado-capitan/resultado-capitan.component';

@Component({
  standalone: true,
  imports: [
    DatePipe,
    NuevoPartidoComponent,
    EditarPartidoComponent,
    ResultadoCapitanComponent
  ],
  selector: 'app-partidos',
  templateUrl: './partidos.html',
  styleUrl: './partidos.css'
})
export class PartidosComponent implements OnInit {
  @Input() rol: 'admin' | 'normal' | 'capitan' | 'arbitro' = 'normal';
  @Input() filtroEquipo = '';
  @Input() filtroArbitro = '';
  // Permite reconocer partidos antiguos guardados con el nombre de usuario
  // (por ejemplo, "arbitro1") y los nuevos guardados con el nombre real.
  @Input() filtroArbitroAlternativo = '';

  creandoPartido = false;
  partidoAEditar: Partido | null = null;
  partidoCapitan: Partido | null = null;
  partidos: Partido[] = [];
  cargando = true;
  mensajeError = '';

  private readonly partidosService = inject(PartidosService);

  ngOnInit(): void {
    this.cargarPartidos();
  }

  private normalizar(valor: string | undefined | null): string {
    return (valor ?? '')
      .trim()
      .toLocaleLowerCase('es')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  get partidosMostrados(): Partido[] {
    if (this.rol === 'admin') {
      return this.partidos;
    }

    if (this.rol === 'arbitro') {
      const identificadores = [
        this.normalizar(this.filtroArbitro),
        this.normalizar(this.filtroArbitroAlternativo)
      ].filter(Boolean);

      if (identificadores.length === 0) {
        return [];
      }

      return this.partidos.filter(partido =>
        identificadores.includes(this.normalizar(partido.arbitro))
      );
    }

    const equipo = this.normalizar(this.filtroEquipo);
    if (!equipo) {
      return [];
    }

    return this.partidos.filter(partido =>
      this.normalizar(partido.equipoLocal) === equipo ||
      this.normalizar(partido.equipoVisitante) === equipo
    );
  }

  cargarPartidos(): void {
    this.cargando = true;
    this.mensajeError = '';

    this.partidosService.obtenerPartidos().subscribe({
      next: (datos: Partido[]) => {
        this.partidos = (Array.isArray(datos) ? datos : []).map((partido: any) => ({
          ...partido,
          id: String(partido.id ?? partido._id)
        }));
        this.cargando = false;
      },
      error: error => {
        console.error('Error al cargar partidos:', error);
        this.mensajeError =
          'No se han podido cargar los partidos. Comprueba que el servidor esté iniciado.';
        this.cargando = false;
      }
    });
  }

  puedeIntroducirResultado(partido: Partido): boolean {
    const fechaPartido = new Date(`${partido.fecha}T23:59:59`);
    return fechaPartido.getTime() < Date.now() && partido.estado !== 'finalizado';
  }

  abrirNuevoPartido(): void {
    this.creandoPartido = true;
  }

  cerrarNuevoPartido(): void {
    this.creandoPartido = false;
    this.cargarPartidos();
  }

  abrirEditarPartido(partido: Partido): void {
    this.partidoAEditar = { ...partido };
  }

  cerrarEditarPartido(): void {
    this.partidoAEditar = null;
    this.cargarPartidos();
  }

  abrirResultadoCapitan(partido: Partido): void {
    this.partidoCapitan = partido;
  }

  cerrarResultadoCapitan(): void {
    this.partidoCapitan = null;
    this.cargarPartidos();
  }
}
