import { Component, OnInit } from '@angular/core';
import { EventosService } from '../../services/eventos';
import { Evento } from '../../models/evento';

@Component({
  selector: 'app-favorites',
  standalone: false,
  templateUrl: './favorites.html',
  styleUrls: ['./favorites.scss']
})
export class FavoritesComponent implements OnInit {
  favoritos: Evento[] = [];
  eventoSeleccionado: Evento | null = null;

  constructor(public eventosService: EventosService) {}

  ngOnInit(): void {
    this.eventosService.eventos$.subscribe(() => {
      this.favoritos = this.eventosService.getFavoritos();
    });
  }

  toggleFavorito(id: string): void {
    this.eventosService.toggleFavorito(id);
  }

  abrirModal(evento: Evento): void { this.eventoSeleccionado = evento; }
  cerrarModal(): void { this.eventoSeleccionado = null; }
}