import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { EventosService } from '../../services/eventos';
import { Evento } from '../../models/evento';

type CategoriaEvento = 'Todas' | 'Cine' | 'Teatro' | 'Museo' | 'Aire Libre';

@Component({
  selector: 'app-event-list',
  standalone: false,
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.scss']
})
export class EventListComponent implements OnInit {

  @ViewChild('carrusel') carruselRef!: ElementRef<HTMLElement>;

  categorias: CategoriaEvento[] = ['Todas', 'Cine', 'Teatro', 'Museo', 'Aire Libre'];
  categoriaSeleccionada: CategoriaEvento = 'Todas';
  eventoSeleccionado: Evento | null = null;
  eventosFiltrados: Evento[] = [];

  mostrarToast = false;

  iconos: Record<CategoriaEvento, string> = {
    'Todas': '🎪',
    'Cine': '🎬',
    'Teatro': '🎭',
    'Museo': '🏛️',
    'Aire Libre': '🌿'
  };

  constructor(public eventosService: EventosService) {}

  ngOnInit(): void {
    this.eventosService.eventos$.subscribe(() => {
      this.filtrar(this.categoriaSeleccionada);
    });

    this.mostrarToast = true;
    setTimeout(() => { this.mostrarToast = false; }, 5000);
  }

  filtrar(cat: CategoriaEvento): void {
    this.categoriaSeleccionada = cat;
    this.eventosFiltrados = cat === 'Todas'
      ? this.eventosService.getEventos()
      : this.eventosService.getEventos().filter(e => e.categoria === cat);
  }

  abrirDetalle(evento: Evento): void {
    this.eventoSeleccionado = evento;
  }

  cerrarDetalle(): void {
    this.eventoSeleccionado = null;
  }

  scrollIzq(): void {
    this.carruselRef.nativeElement.scrollBy({ left: -300, behavior: 'smooth' });
  }

  scrollDer(): void {
    this.carruselRef.nativeElement.scrollBy({ left: 300, behavior: 'smooth' });
  }

  eliminarEvento(id: string): void {
    this.eventosService.eliminarEvento(id);
    this.eventoSeleccionado = null;
  }
}