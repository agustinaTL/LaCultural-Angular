import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EventosService } from '../../services/eventos';
import { Evento } from '../../models/evento';

@Component({
  selector: 'app-crear-evento',
  standalone: false,
  templateUrl: './crear-evento.html',
  styleUrls: ['./crear-evento.scss']
})
export class CrearEventoComponent {

  imagenPreview: string = '';
  yaCreado = false;
  enviando = false;
  errorApi = '';

  eventoForm = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(3)]),
    categoria: new FormControl<'Cine' | 'Teatro' | 'Museo' | 'Aire Libre'>('Cine', [Validators.required]),
    lugar: new FormControl('', [Validators.required]),
    horario: new FormControl('', [Validators.required]),
  });

  constructor(
    private eventosService: EventosService,
    private router: Router
  ) {}

    get nombre(): FormControl {
    return this.eventoForm.controls.nombre as FormControl;
  }

  get lugar(): FormControl {
    return this.eventoForm.controls.lugar as FormControl;
  }

  get horario(): FormControl {
    return this.eventoForm.controls.horario as FormControl;
  }

  onImagenSeleccionada(event: any): void {
    const archivo = event.target.files[0];
    if (!archivo) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.imagenPreview = reader.result as string;
    };
    reader.readAsDataURL(archivo);
  }

  guardarEvento(): void {
    if (this.yaCreado || this.enviando) return;

    if (this.eventoForm.invalid || !this.imagenPreview) {
      this.eventoForm.markAllAsTouched();
      if (!this.imagenPreview) this.errorApi = 'Subí una imagen para el evento.';
      return;
    }

    const { nombre, categoria, lugar, horario } = this.eventoForm.getRawValue();

    const nuevoEvento: Omit<Evento, 'id'> = {
      nombre: nombre!,
      categoria: categoria!,
      lugar: lugar!,
      horario: horario!,
      imagen: this.imagenPreview,
      favorito: false,
      reservado: false,
      creadoPorUsuario: true,
      esNuevo: true,
      visto: false
    };

    this.enviando = true;
    this.eventosService.agregarEvento(nuevoEvento).subscribe({
      next: () => {
        this.yaCreado = true;
        this.router.navigate(['/eventos']);
      },
      error: () => {
        this.enviando = false;
        this.errorApi = 'No se pudo crear el evento. Probá de nuevo.';
      }
    });
  }
}