import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private readonly apiUrl = '/api/usuarios';
  private readonly storageKey = 'liga_usuario_activo';
  usuarioActivo: Usuario | null = this.cargarSesion();

  constructor(private http: HttpClient) {}

  login(usuario: string, password: string): Observable<Usuario> {
    const params = new HttpParams().set('usuario', usuario).set('password', password);
    return this.http.get<Usuario>(`${this.apiUrl}/login`, { params });
  }

  iniciarSesion(usuario: string, password: string): Observable<Usuario> {
    return this.login(usuario, password);
  }

  registrar(datos: Partial<Usuario> & { password: string }): Observable<any> {
    return this.http.post<any>(this.apiUrl, datos);
  }

  registrarUsuario(datos: Partial<Usuario> & { password: string }): Observable<any> {
    return this.registrar(datos);
  }

  obtenerUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }

  guardarSesion(usuario: Usuario): void {
    this.usuarioActivo = usuario;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.storageKey, JSON.stringify(usuario));
    }
  }

  cerrarSesion(): void {
    this.usuarioActivo = null;
    if (typeof localStorage !== 'undefined') localStorage.removeItem(this.storageKey);
  }

  private cargarSesion(): Usuario | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const valor = localStorage.getItem(this.storageKey);
      return valor ? JSON.parse(valor) as Usuario : null;
    } catch {
      return null;
    }
  }
}
