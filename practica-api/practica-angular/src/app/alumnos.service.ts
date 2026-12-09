import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Alumno } from './alumno';

@Injectable({ providedIn: 'root' })
export class AlumnosService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/alumnos';

  // GET: lista de alumnos
  getAlumnos(): Observable<Alumno[]> {
    return this.http.get<Alumno[]>(this.url);
  }

  // POST: añade un alumno nuevo
  addAlumno(alumno: Alumno): Observable<Alumno> {
    return this.http.post<Alumno>(this.url, alumno);
  }

  // PUT: reemplaza el registro completo
  updateAlumno(id: string, alumno: Alumno): Observable<Alumno> {
    return this.http.put<Alumno>(`${this.url}/${id}`, alumno);
  }

  // PATCH: modifica solo los campos indicados
  patchAlumno(id: string, cambios: Partial<Alumno>): Observable<Alumno> {
    return this.http.patch<Alumno>(`${this.url}/${id}`, cambios);
  }
}
