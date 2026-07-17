import { Component, OnInit } from '@angular/core';
import { EventosService } from '../../services/eventos';
import { Evento } from '../../models/evento';

export interface DatosTarjeta {
  numero: string;
  vencimiento: string;
  cvv: string;
  nombre: string;
}

@Component({
  selector: 'app-reservas',
  standalone: false,
  templateUrl: './reservas.html',
  styleUrls: ['./reservas.scss']
})
export class ReservasComponent implements OnInit {
  reservados: Evento[] = [];
  pagoSeleccionado: string | null = null;
  metodoPago: string | null = null;
  pagoConfirmado: boolean = false;
  datosTarjeta: DatosTarjeta = { numero: '', vencimiento: '', cvv: '', nombre: '' };

  constructor(public eventosService: EventosService) {}

  ngOnInit(): void {
    this.eventosService.eventos$.subscribe(() => {
      this.reservados = this.eventosService.getReservados();
    });
  }

  eliminarReserva(id: string): void {
    this.eventosService.eliminarReserva(id);
  }

  abrirPago(id: string): void {
    this.pagoSeleccionado = id;
    this.metodoPago = null;
    this.pagoConfirmado = false;
  }

  cerrarPago(): void {
    this.pagoSeleccionado = null;
    this.metodoPago = null;
    this.pagoConfirmado = false;
    this.datosTarjeta = { numero: '', vencimiento: '', cvv: '', nombre: '' };
  }

  confirmarPago(): void { this.pagoConfirmado = true; }

  getNombreEvento(id: string): string {
    return this.eventosService.getEventos().find(e => e.id === id)?.nombre ?? '';
  }
}