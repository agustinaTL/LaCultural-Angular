import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Evento } from '../../models/evento';

@Component({
  selector: 'app-event-card',
  standalone: false,
  templateUrl: './event-card.html',
  styleUrls: ['./event-card.scss']
})
export class EventCardComponent {
  @Input()  evento!: Evento;
  @Output() toggleFavorito  = new EventEmitter<string>();
  @Output() reservar        = new EventEmitter<string>();
  @Output() eliminarReserva = new EventEmitter<string>();
  @Output() verDetalle      = new EventEmitter<Evento>();
}