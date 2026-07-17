import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Evento } from '../models/evento';

@Injectable({ providedIn: 'root' })
export class EventosService {

  private readonly apiUrl = 'https://6a5a8a6ead8332e75f0291cf.mockapi.io/api/v1/eventos';

  private eventos: Evento[] = [];
  private eventosSubject = new BehaviorSubject<Evento[]>([]);

  /** Los componentes pueden suscribirse acá para reaccionar cuando cambian los eventos. */
  eventos$ = this.eventosSubject.asObservable();

  constructor(private http: HttpClient) {
    this.cargarEventos();
  }

  /** GET: trae los eventos desde la API externa (MockAPI). */
  private cargarEventos(): void {
    this.http.get<Evento[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.eventos = data;
        this.emitir();
      },
      error: (err) => {
        console.error('Error al cargar eventos desde la API:', err);
      }
    });
  }

  private emitir(): void {
    this.eventosSubject.next([...this.eventos]);
  }

  getEventos(): Evento[] { return this.eventos; }
  getFavoritos(): Evento[] { return this.eventos.filter(e => e.favorito); }
  getReservados(): Evento[] { return this.eventos.filter(e => e.reservado); }

  toggleFavorito(id: string): void {
    const e = this.eventos.find(e => e.id === id);
    if (e) { e.favorito = !e.favorito; this.emitir(); }
  }

  reservar(id: string): void {
    const e = this.eventos.find(e => e.id === id);
    if (e) { e.reservado = true; this.emitir(); }
  }

  eliminarReserva(id: string): void {
    const e = this.eventos.find(e => e.id === id);
    if (e) { e.reservado = false; this.emitir(); }
  }

  /** POST: crea el evento contra la API externa y lo agrega a la lista local al confirmarse. */
  agregarEvento(evento: Omit<Evento, 'id'>): Observable<Evento> {
    return this.http.post<Evento>(this.apiUrl, evento).pipe(
      tap((eventoCreado) => {
        this.eventos.unshift(eventoCreado);
        this.emitir();
      })
    );
  }

  /** DELETE: elimina el evento contra la API externa. */
  eliminarEvento(id: string): void {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.eventos = this.eventos.filter(e => e.id !== id);
        this.emitir();
      },
      error: (err) => console.error('Error al eliminar evento:', err)
    });
  }

  getCantidadEventosNuevos(): number {
    return this.eventos.filter(e => e.creadoPorUsuario && !e.visto).length;
  }

  getEventosNuevosNoVistos(): Evento[] {
    return this.eventos.filter(e => e.creadoPorUsuario && !e.visto);
  }

  marcarEventosComoVistos(): void {
    this.eventos
      .filter(e => e.creadoPorUsuario)
      .forEach(e => e.visto = true);
    this.emitir();
  }
}