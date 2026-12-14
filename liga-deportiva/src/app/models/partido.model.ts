export interface Partido {
  id: string;
  deporte: string;
  equipoLocal: string;
  equipoVisitante: string;
  fecha: string;
  ubicacion: string;
  arbitro: string;
  golesLocal: number | null;
  golesVisitante: number | null;
  estado: 'pendiente' | 'esperando_capitan' | 'pendiente_revision' | 'finalizado';
  resultadoCapitanLocal?: string;
  resultadoCapitanVisitante?: string;
}

export interface NuevoPartidoInfo {
  deporte: string;
  equipoLocal: string;
  equipoVisitante: string;
  fecha: string;
  ubicacion: string;
  arbitro: string;
}
