import { type Usuario } from './models/usuario.model';
import { type Equipo } from './models/equipo.model';
import { type Jugador } from './models/jugador.model';
import { type Arbitro } from './models/arbitro.model';
import { type Clasificacion } from './models/clasificacion.model';
import { type Noticia } from './models/noticia.model';
import { type Partido } from './models/partido.model';

export const USUARIOS_DATOS: Usuario[] = [
  {
    id: 'u1',
    nombre: 'Administrador Liga',
    usuario: 'admin',
    contrasena: '123',
    tipo: 'admin'
  },
  {
    id: 'u2',
    nombre: 'Mario Pérez',
    usuario: 'usuario1',
    contrasena: '123',
    tipo: 'normal',
    equipo: 'Los Mambas 2ºDAM'
  },
  {
    id: 'u3',
    nombre: 'Alejandro Gómez',
    usuario: 'capitan1',
    contrasena: '123',
    tipo: 'capitan',
    equipo: 'Los Mambas 2ºDAM'
  },
  {
    id: 'u4',
    nombre: 'Marta Ruiz',
    usuario: 'capitan2',
    contrasena: '123',
    tipo: 'capitan',
    equipo: 'Titanes del IES'
  },
  {
    id: 'u5',
    nombre: 'Antonio Prieto',
    usuario: 'arbitro1',
    contrasena: '123',
    tipo: 'arbitro',
    deporte: 'Baloncesto'
  }
];

export const EQUIPOS_DATOS: Equipo[] = [
  // Baloncesto
  { id: 'e1', nombre: 'Los Mambas 2ºDAM', deporte: 'Baloncesto', curso: '2º DAM', capitan: 'Alejandro Gómez' },
  { id: 'e2', nombre: 'Los Bulls de 1º Bach', deporte: 'Baloncesto', curso: '1º Bachillerato', capitan: 'Sergio Ramos' },
  { id: 'e3', nombre: 'Titanes del IES', deporte: 'Baloncesto', curso: 'ESO / Bachillerato', capitan: 'Marta Ruiz' },
  // Fútbol Sala
  { id: 'e4', nombre: 'Galácticos FC', deporte: 'Fútbol Sala', curso: 'IES', capitan: 'Lucía Martínez' },
  { id: 'e5', nombre: 'Rayo VCF', deporte: 'Fútbol Sala', curso: 'IES', capitan: 'David Silva' },
  { id: 'e6', nombre: 'Inter Movistar Junior', deporte: 'Fútbol Sala', curso: 'IES', capitan: 'Paula Blázquez' },
  // Voleibol
  { id: 'e7', nombre: 'Voleibol Voladores', deporte: 'Voleibol', curso: 'Mixto IES', capitan: 'Carlos Ruiz' },
  { id: 'e8', nombre: 'Los Aéreos', deporte: 'Voleibol', curso: 'Mixto IES', capitan: 'Andrea Gil' },
  { id: 'e9', nombre: 'Red Sharks', deporte: 'Voleibol', curso: 'Mixto IES', capitan: 'Hugo Navarro' },
  // Tenis
  { id: 'e10', nombre: 'Smash Brothers', deporte: 'Tenis', curso: 'Dobles IES', capitan: 'Daniel Ortega' },
  { id: 'e11', nombre: 'Match Point', deporte: 'Tenis', curso: 'Dobles IES', capitan: 'Nuria Campos' },
  { id: 'e12', nombre: 'Los Ases', deporte: 'Tenis', curso: 'Dobles IES', capitan: 'Tomás Vidal' }
];

export const JUGADORES_DATOS: Jugador[] = [
  // Baloncesto
  { id: 'j1', nombre: 'Alejandro Gómez', equipo: 'Los Mambas 2ºDAM', deporte: 'Baloncesto', dorsal: 23, posicion: 'Base', avatar: 'alumno.png' },
  { id: 'j2', nombre: 'Mario Pérez', equipo: 'Los Mambas 2ºDAM', deporte: 'Baloncesto', dorsal: 7, posicion: 'Alero', avatar: 'alumno.png' },
  { id: 'j3', nombre: 'Sofía López', equipo: 'Los Mambas 2ºDAM', deporte: 'Baloncesto', dorsal: 14, posicion: 'Pívot', avatar: 'alumno.png' },
  { id: 'j4', nombre: 'Sergio Ramos', equipo: 'Los Bulls de 1º Bach', deporte: 'Baloncesto', dorsal: 8, posicion: 'Escolta', avatar: 'alumno.png' },
  { id: 'j5', nombre: 'Elena Vega', equipo: 'Los Bulls de 1º Bach', deporte: 'Baloncesto', dorsal: 15, posicion: 'Pívot', avatar: 'alumno.png' },
  { id: 'j6', nombre: 'Marta Ruiz', equipo: 'Titanes del IES', deporte: 'Baloncesto', dorsal: 12, posicion: 'Ala-Pívot', avatar: 'alumno.png' },
  { id: 'j7', nombre: 'Javier Soria', equipo: 'Titanes del IES', deporte: 'Baloncesto', dorsal: 4, posicion: 'Base', avatar: 'alumno.png' },
  // Fútbol Sala
  { id: 'j8', nombre: 'Lucía Martínez', equipo: 'Galácticos FC', deporte: 'Fútbol Sala', dorsal: 10, posicion: 'Delantera', avatar: 'alumno.png' },
  { id: 'j9', nombre: 'Jorge Sanz', equipo: 'Galácticos FC', deporte: 'Fútbol Sala', dorsal: 1, posicion: 'Portero', avatar: 'alumno.png' },
  { id: 'j10', nombre: 'David Silva', equipo: 'Rayo VCF', deporte: 'Fútbol Sala', dorsal: 21, posicion: 'Cierre', avatar: 'alumno.png' },
  { id: 'j11', nombre: 'Ana Belén', equipo: 'Rayo VCF', deporte: 'Fútbol Sala', dorsal: 11, posicion: 'Ala', avatar: 'alumno.png' },
  { id: 'j12', nombre: 'Paula Blázquez', equipo: 'Inter Movistar Junior', deporte: 'Fútbol Sala', dorsal: 7, posicion: 'Ala', avatar: 'alumno.png' },
  { id: 'j13', nombre: 'Marcos Antón', equipo: 'Inter Movistar Junior', deporte: 'Fútbol Sala', dorsal: 13, posicion: 'Portero', avatar: 'alumno.png' },
  // Voleibol
  { id: 'j14', nombre: 'Carlos Ruiz', equipo: 'Voleibol Voladores', deporte: 'Voleibol', dorsal: 5, posicion: 'Colocador', avatar: 'alumno.png' },
  { id: 'j15', nombre: 'Elena Torres', equipo: 'Voleibol Voladores', deporte: 'Voleibol', dorsal: 6, posicion: 'Central', avatar: 'alumno.png' },
  { id: 'j16', nombre: 'Andrea Gil', equipo: 'Los Aéreos', deporte: 'Voleibol', dorsal: 9, posicion: 'Opuesto', avatar: 'alumno.png' },
  { id: 'j17', nombre: 'Raúl Gómez', equipo: 'Los Aéreos', deporte: 'Voleibol', dorsal: 2, posicion: 'Líbero', avatar: 'alumno.png' },
  { id: 'j18', nombre: 'Hugo Navarro', equipo: 'Red Sharks', deporte: 'Voleibol', dorsal: 3, posicion: 'Central', avatar: 'alumno.png' },
  { id: 'j19', nombre: 'Sara Montero', equipo: 'Red Sharks', deporte: 'Voleibol', dorsal: 18, posicion: 'Receptor', avatar: 'alumno.png' },
  // Tenis
  { id: 'j20', nombre: 'Daniel Ortega', equipo: 'Smash Brothers', deporte: 'Tenis', dorsal: 1, posicion: 'Lado derecho', avatar: 'alumno.png' },
  { id: 'j21', nombre: 'Pablo Ruiz', equipo: 'Smash Brothers', deporte: 'Tenis', dorsal: 2, posicion: 'Lado izquierdo', avatar: 'alumno.png' },
  { id: 'j22', nombre: 'Nuria Campos', equipo: 'Match Point', deporte: 'Tenis', dorsal: 1, posicion: 'Lado derecho', avatar: 'alumno.png' },
  { id: 'j23', nombre: 'Irene Lara', equipo: 'Match Point', deporte: 'Tenis', dorsal: 2, posicion: 'Lado izquierdo', avatar: 'alumno.png' },
  { id: 'j24', nombre: 'Tomás Vidal', equipo: 'Los Ases', deporte: 'Tenis', dorsal: 1, posicion: 'Lado derecho', avatar: 'alumno.png' },
  { id: 'j25', nombre: 'Laura Peña', equipo: 'Los Ases', deporte: 'Tenis', dorsal: 2, posicion: 'Lado izquierdo', avatar: 'alumno.png' }
];

export const ARBITROS_DATOS: Arbitro[] = [
  { id: 'a1', nombre: 'Antonio Prieto', deporte: 'Baloncesto', rol: 'Principal', horario: 'Lunes y miércoles', curso: 'Lunes y miércoles' },
  { id: 'a2', nombre: 'Laura Cano', deporte: 'Baloncesto', rol: 'Mesa', horario: 'Lunes y miércoles', curso: 'Lunes y miércoles' },
  { id: 'a3', nombre: 'Miguel Ángel Ortiz', deporte: 'Fútbol Sala', rol: 'Principal', horario: 'Martes y jueves', curso: 'Martes y jueves' },
  { id: 'a4', nombre: 'Rocío Sánchez', deporte: 'Fútbol Sala', rol: 'Asistente', horario: 'Martes y jueves', curso: 'Martes y jueves' },
  { id: 'a5', nombre: 'Pablo Herrera', deporte: 'Voleibol', rol: 'Primer árbitro', horario: 'Jueves', curso: 'Jueves' },
  { id: 'a6', nombre: 'Irene Molina', deporte: 'Voleibol', rol: 'Anotadora', horario: 'Jueves', curso: 'Jueves' },
  { id: 'a7', nombre: 'Elena Ríos', deporte: 'Tenis', rol: 'Juez de silla', horario: 'Viernes', curso: 'Viernes' },
  { id: 'a8', nombre: 'Raúl Fuentes', deporte: 'Tenis', rol: 'Juez de línea', horario: 'Viernes', curso: 'Viernes' }
];

export const CLASIFICACIONES_DATOS: Clasificacion[] = [
  // Baloncesto
  { id: 'c1', equipo: 'Los Mambas 2ºDAM', deporte: 'Baloncesto', pj: 2, pg: 2, pe: 0, pp: 0, puntos: 4, detallePuntos: '4' },
  { id: 'c2', equipo: 'Titanes del IES', deporte: 'Baloncesto', pj: 2, pg: 1, pe: 0, pp: 1, puntos: 2, detallePuntos: '2' },
  { id: 'c3', equipo: 'Los Bulls de 1º Bach', deporte: 'Baloncesto', pj: 2, pg: 0, pe: 0, pp: 2, puntos: 0, detallePuntos: '0' },
  // Fútbol Sala
  { id: 'c4', equipo: 'Galácticos FC', deporte: 'Fútbol Sala', pj: 2, pg: 2, pe: 0, pp: 0, puntos: 6, detallePuntos: '6' },
  { id: 'c5', equipo: 'Rayo VCF', deporte: 'Fútbol Sala', pj: 2, pg: 0, pe: 1, pp: 1, puntos: 1, detallePuntos: '1' },
  { id: 'c6', equipo: 'Inter Movistar Junior', deporte: 'Fútbol Sala', pj: 2, pg: 0, pe: 1, pp: 1, puntos: 1, detallePuntos: '1' },
  // Voleibol Mixto
  { id: 'c7', equipo: 'Voleibol Voladores', deporte: 'Voleibol', pj: 2, pg: 2, pe: 0, pp: 0, puntos: 4, detallePuntos: '4 (+3)' },
  { id: 'c8', equipo: 'Los Aéreos', deporte: 'Voleibol', pj: 2, pg: 1, pe: 0, pp: 1, puntos: 2, detallePuntos: '2 (0)' },
  { id: 'c9', equipo: 'Red Sharks', deporte: 'Voleibol', pj: 2, pg: 0, pe: 0, pp: 2, puntos: 0, detallePuntos: '0 (-3)' },
  // Tenis
  { id: 'c10', equipo: 'Smash Brothers', deporte: 'Tenis', pj: 2, pg: 2, pe: 0, pp: 0, puntos: 4, detallePuntos: '4 (+3)' },
  { id: 'c11', equipo: 'Match Point', deporte: 'Tenis', pj: 2, pg: 1, pe: 0, pp: 1, puntos: 2, detallePuntos: '2 (-1)' },
  { id: 'c12', equipo: 'Los Ases', deporte: 'Tenis', pj: 2, pg: 0, pe: 0, pp: 2, puntos: 0, detallePuntos: '0 (-2)' }
];

export const NOTICIAS_DATOS: Noticia[] = [
  {
    id: 'n1',
    titulo: '¡Arranca la gran final de Baloncesto!',
    resumen: 'El pabellón del instituto se llenó para el partido inaugural. Los Mambas se impusieron por 48-45 a Titanes del IES con una canasta de su capitán a falta de diez segundos.',
    fecha: '2026-10-08',
    deporte: 'Baloncesto'
  },
  {
    id: 'n2',
    titulo: 'Abierto plazo de inscripciones',
    resumen: 'Cada equipo necesita un capitán responsable ante la organización y entre 5 y 10 jugadores por competición. En voleibol, los equipos deben ser mixtos.',
    fecha: '2026-10-05',
    deporte: 'Inscripciones'
  },
  {
    id: 'n3',
    titulo: 'Jornada de convivencia deportiva',
    resumen: 'Más de 200 estudiantes compartieron pista en torneos relámpago de baloncesto, fútbol sala y voleibol para fomentar el compañerismo y presentar la liga del curso.',
    fecha: '2026-10-02',
    deporte: 'Convivencia'
  }
];

export const PARTIDOS_DATOS: Partido[] = [
  // Resultados Jornada 1 - Baloncesto
  {
    id: 'p1',
    deporte: 'Baloncesto',
    equipoLocal: 'Los Mambas 2ºDAM',
    equipoVisitante: 'Titanes del IES',
    fecha: '2026-10-08',
    ubicacion: 'Pabellón del Instituto',
    arbitro: 'Antonio Prieto',
    golesLocal: 48,
    golesVisitante: 45,
    estado: 'finalizado'
  },
  {
    id: 'p2',
    deporte: 'Baloncesto',
    equipoLocal: 'Los Bulls de 1º Bach',
    equipoVisitante: 'Los Mambas 2ºDAM',
    fecha: '2026-10-12',
    ubicacion: 'Pabellón del Instituto',
    arbitro: 'Antonio Prieto',
    golesLocal: 35,
    golesVisitante: 50,
    estado: 'finalizado'
  },
  {
    id: 'p3',
    deporte: 'Baloncesto',
    equipoLocal: 'Titanes del IES',
    equipoVisitante: 'Los Bulls de 1º Bach',
    fecha: '2026-10-14',
    ubicacion: 'Pabellón del Instituto',
    arbitro: 'Antonio Prieto',
    golesLocal: 42,
    golesVisitante: 39,
    estado: 'finalizado'
  },
  // Resultados Jornada 1 - Fútbol Sala
  {
    id: 'p4',
    deporte: 'Fútbol Sala',
    equipoLocal: 'Galácticos FC',
    equipoVisitante: 'Rayo VCF',
    fecha: '2026-10-06',
    ubicacion: 'Polideportivo del Instituto',
    arbitro: 'Miguel Ángel Ortiz',
    golesLocal: 3,
    golesVisitante: 2,
    estado: 'finalizado'
  },
  {
    id: 'p5',
    deporte: 'Fútbol Sala',
    equipoLocal: 'Inter Movistar Junior',
    equipoVisitante: 'Galácticos FC',
    fecha: '2026-10-13',
    ubicacion: 'Polideportivo del Instituto',
    arbitro: 'Miguel Ángel Ortiz',
    golesLocal: 1,
    golesVisitante: 4,
    estado: 'finalizado'
  },
  {
    id: 'p6',
    deporte: 'Fútbol Sala',
    equipoLocal: 'Rayo VCF',
    equipoVisitante: 'Inter Movistar Junior',
    fecha: '2026-10-15',
    ubicacion: 'Polideportivo del Instituto',
    arbitro: 'Miguel Ángel Ortiz',
    golesLocal: 2,
    golesVisitante: 2,
    estado: 'finalizado'
  },
  // Resultados Jornada 1 - Voleibol Mixto
  {
    id: 'p7',
    deporte: 'Voleibol',
    equipoLocal: 'Voleibol Voladores',
    equipoVisitante: 'Los Aéreos',
    fecha: '2026-10-08',
    ubicacion: 'Pista Voleibol IES',
    arbitro: 'Pablo Herrera',
    golesLocal: 2,
    golesVisitante: 1,
    estado: 'finalizado'
  },
  {
    id: 'p8',
    deporte: 'Voleibol',
    equipoLocal: 'Red Sharks',
    equipoVisitante: 'Voleibol Voladores',
    fecha: '2026-10-15',
    ubicacion: 'Pista Voleibol IES',
    arbitro: 'Pablo Herrera',
    golesLocal: 0,
    golesVisitante: 2,
    estado: 'finalizado'
  },
  {
    id: 'p9',
    deporte: 'Voleibol',
    equipoLocal: 'Los Aéreos',
    equipoVisitante: 'Red Sharks',
    fecha: '2026-10-15',
    ubicacion: 'Pista Voleibol IES',
    arbitro: 'Pablo Herrera',
    golesLocal: 2,
    golesVisitante: 1,
    estado: 'finalizado'
  },
  // Resultados Jornada 1 - Tenis (dobles)
  {
    id: 'p10',
    deporte: 'Tenis',
    equipoLocal: 'Smash Brothers',
    equipoVisitante: 'Match Point',
    fecha: '2026-10-09',
    ubicacion: 'Pistas de Tenis del Centro',
    arbitro: 'Elena Ríos',
    golesLocal: 2,
    golesVisitante: 0,
    estado: 'finalizado'
  },
  {
    id: 'p11',
    deporte: 'Tenis',
    equipoLocal: 'Los Ases',
    equipoVisitante: 'Smash Brothers',
    fecha: '2026-10-16',
    ubicacion: 'Pistas de Tenis del Centro',
    arbitro: 'Elena Ríos',
    golesLocal: 1,
    golesVisitante: 2,
    estado: 'finalizado'
  },
  {
    id: 'p12',
    deporte: 'Tenis',
    equipoLocal: 'Match Point',
    equipoVisitante: 'Los Ases',
    fecha: '2026-10-16',
    ubicacion: 'Pistas de Tenis del Centro',
    arbitro: 'Elena Ríos',
    golesLocal: 2,
    golesVisitante: 1,
    estado: 'finalizado'
  },
  // Próximos partidos (pendientes de jugar / introducir resultado)
  {
    id: 'p13',
    deporte: 'Baloncesto',
    equipoLocal: 'Los Mambas 2ºDAM',
    equipoVisitante: 'Titanes del IES',
    fecha: '2026-10-20',
    ubicacion: 'Pabellón del Instituto',
    arbitro: 'Antonio Prieto',
    golesLocal: null,
    golesVisitante: null,
    estado: 'pendiente'
  },
  {
    id: 'p14',
    deporte: 'Fútbol Sala',
    equipoLocal: 'Galácticos FC',
    equipoVisitante: 'Rayo VCF',
    fecha: '2026-10-22',
    ubicacion: 'Polideportivo del Instituto',
    arbitro: 'Miguel Ángel Ortiz',
    golesLocal: null,
    golesVisitante: null,
    estado: 'pendiente'
  },
  {
    id: 'p15',
    deporte: 'Voleibol',
    equipoLocal: 'Los Aéreos',
    equipoVisitante: 'Red Sharks',
    fecha: '2026-10-22',
    ubicacion: 'Pista Voleibol IES',
    arbitro: 'Pablo Herrera',
    golesLocal: null,
    golesVisitante: null,
    estado: 'pendiente'
  },
  {
    id: 'p16',
    deporte: 'Tenis',
    equipoLocal: 'Smash Brothers',
    equipoVisitante: 'Los Ases',
    fecha: '2026-10-23',
    ubicacion: 'Pistas de Tenis del Centro',
    arbitro: 'Elena Ríos',
    golesLocal: null,
    golesVisitante: null,
    estado: 'pendiente'
  }
];
