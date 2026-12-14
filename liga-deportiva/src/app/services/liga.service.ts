import { Injectable } from '@angular/core';
import {
  EQUIPOS_DATOS,
  JUGADORES_DATOS,
  ARBITROS_DATOS,
  CLASIFICACIONES_DATOS,
  NOTICIAS_DATOS
} from '../liga_datos';

@Injectable({ providedIn: 'root' })
export class LigaService {
  equipos = [...EQUIPOS_DATOS];
  jugadores = [...JUGADORES_DATOS];
  arbitros = [...ARBITROS_DATOS];
  clasificaciones = [...CLASIFICACIONES_DATOS];
  noticias = [...NOTICIAS_DATOS];
}
