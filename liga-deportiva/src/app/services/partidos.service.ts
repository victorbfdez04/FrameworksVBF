import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Partido } from '../models/partido.model';

@Injectable({ providedIn: 'root' })
export class PartidosService {
  private readonly apiUrl = '/api/partidos';
  constructor(private http: HttpClient) {}

  obtenerPartidos(): Observable<Partido[]> {
    return this.http.get<Partido[]>(this.apiUrl);
  }

  crearPartido(partido: Partial<Partido>): Observable<Partido> {
    return this.http.post<Partido>(this.apiUrl, partido);
  }

  agregarPartido(partido: Partial<Partido>): Observable<Partido> {
    return this.crearPartido(partido);
  }

  actualizarPartido(partido: Partido): Observable<Partido> {
    return this.http.put<Partido>(`${this.apiUrl}/${encodeURIComponent(partido.id)}`, partido);
  }

  registrarResultadoCapitan(
    id: string,
    equipo: string,
    golesLocal: number,
    golesVisitante: number
  ): Observable<any> {
    return this.http.post(`${this.apiUrl}/${encodeURIComponent(id)}/resultados`, {
      equipo, golesLocal, golesVisitante
    });
  }
}
