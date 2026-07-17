export interface Evento {
  id: string;

  nombre: string;

  categoria:
    | 'Cine'
    | 'Teatro'
    | 'Museo'
    | 'Aire Libre';

  lugar: string;

  horario: string;

  imagen: string;

  favorito: boolean;

  reservado: boolean;

  // Eventos creados por usuarios
  creadoPorUsuario?: boolean;

  // Para la campanita de novedades
  esNuevo?: boolean;

  visto?: boolean;
}