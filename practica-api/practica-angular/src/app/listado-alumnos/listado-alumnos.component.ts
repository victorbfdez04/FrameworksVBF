import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AlumnosService } from '../alumnos.service';
import { Alumno } from '../alumno';

@Component({
  selector: 'app-listado-alumnos',
  imports: [FormsModule],
  templateUrl: './listado-alumnos.component.html',
  styleUrl: './listado-alumnos.component.css'
})
export class ListadoAlumnosComponent implements OnInit {
  private alumnosService = inject(AlumnosService);

  alumnos = signal<Alumno[]>([]);
  mensaje = signal('');

  // null = modo "añadir"; con valor = modo "editar"
  editandoId: string | null = null;

  formulario: Alumno = this.vacio();

  ngOnInit() {
    this.cargarAlumnos();
  }

  private vacio(): Alumno {
    return { nombre: '', apellidos: '', curso: 'SMR' };
  }

  // Calcula el siguiente ID numérico (4, 5, 6...) ignorando IDs que no sean números
  private siguienteId(): string {
    const numeros = this.alumnos()
      .map(a => Number(a.id))
      .filter(n => !isNaN(n));
    return String(Math.max(0, ...numeros) + 1);
  }

  // GET
  cargarAlumnos() {
    this.alumnosService.getAlumnos().subscribe({
      next: datos => this.alumnos.set(datos),
      error: () => this.mensaje.set('Error al cargar los alumnos')
    });
  }

  // POST (añadir) o PUT (editar)
  guardar() {
    if (this.editandoId) {
      this.alumnosService
        .updateAlumno(this.editandoId, { ...this.formulario, id: this.editandoId })
        .subscribe({
          next: () => this.terminar('Alumno modificado correctamente'),
          error: () => this.mensaje.set('Error al modificar el alumno')
        });
    } else {
      const nuevo: Alumno = { ...this.formulario, id: this.siguienteId() };
      this.alumnosService.addAlumno(nuevo).subscribe({
        next: () => this.terminar('Alumno guardado correctamente'),
        error: () => this.mensaje.set('Error al guardar el alumno')
      });
    }
  }

  // Carga los datos de la fila en el formulario
  editar(alumno: Alumno) {
    this.editandoId = alumno.id!;
    this.formulario = { ...alumno }; // copia, para no tocar la tabla hasta guardar
  }

  cancelar() {
    this.editandoId = null;
    this.formulario = this.vacio();
  }

  // PATCH: cambia solo el curso
  cambiarCurso(alumno: Alumno) {
    const nuevoCurso = alumno.curso === 'SMR' ? 'DAM' : 'SMR';
    this.alumnosService.patchAlumno(alumno.id!, { curso: nuevoCurso }).subscribe({
      next: () => this.terminar(`Curso de ${alumno.nombre} actualizado a ${nuevoCurso}`),
      error: () => this.mensaje.set('Error al actualizar el curso')
    });
  }

  private terminar(texto: string) {
    this.mensaje.set(texto);
    this.cancelar();
    this.cargarAlumnos(); // refresca la tabla sin recargar la página
  }
}