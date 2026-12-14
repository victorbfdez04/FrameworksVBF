export interface Usuario {
  id: string;
  nombre: string;
  usuario: string;
  /** Solo para los datos de demostración locales; el servidor no devuelve contraseñas. */
  contrasena?: string;
  tipo: 'admin' | 'normal' | 'capitan' | 'capitán' | 'arbitro' | 'árbitro';
  equipo?: string;
  deporte?: string;
}
