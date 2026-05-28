import { Component } from '@angular/core';

@Component({
  selector: 'app-event-list',
  standalone: false,
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.scss']
})

export class EventListComponent {

  categoriaSeleccionada: string = 'Todas';

  eventos = [
    {
      nombre: 'Festival de Cine',
      categoria: 'Cine',
      lugar: 'Teatro Municipal',
      imagen: 'https://via.placeholder.com/300'
    },
    {
      nombre: 'Obra Hamlet',
      categoria: 'Teatro',
      lugar: 'Centro Cultural',
      imagen: 'https://via.placeholder.com/300'
    },
    {
      nombre: 'Museo Histórico',
      categoria: 'Museo',
      lugar: 'Museo Municipal',
      imagen: 'https://via.placeholder.com/300'
    },
    {
      nombre: 'Picnic Musical',
      categoria: 'Aire Libre',
      lugar: 'Parque Independencia',
      imagen: 'https://via.placeholder.com/300'
    }
  ];

  filtrarCategoria(categoria: string) {
    this.categoriaSeleccionada = categoria;
  }

}