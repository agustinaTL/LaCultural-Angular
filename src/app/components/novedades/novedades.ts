import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EventosService } from '../../services/eventos';
import { Evento } from '../../models/evento';

@Component({
  selector: 'app-novedades',
  standalone: false,
  templateUrl: './novedades.html',
  styleUrls: ['./novedades.scss']
})
export class NovedadesComponent implements OnInit {
  eventos: Evento[] = [];
  eventoSeleccionado: Evento | null = null;

  constructor(
    public eventosService: EventosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.eventosService.eventos$.subscribe(() => {
      this.eventos = this.eventosService.getEventos().filter(e => e.creadoPorUsuario);
    });
  }

  abrirDetalle(evento: Evento): void {
    this.eventoSeleccionado = evento;
  }

  cerrarDetalle(): void {
    this.eventoSeleccionado = null;
  }

  eliminarEvento(id: string): void {
    this.eventosService.eliminarEvento(id);
    this.eventoSeleccionado = null;
  }

  irAEventos(): void {
    this.router.navigate(['/eventos']);
  }
}