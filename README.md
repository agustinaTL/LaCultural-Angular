# LaCultural

Aplicación web desarrollada con Angular para explorar, publicar y gestionar eventos culturales.

## Temática

**LaCultural** es una plataforma de difusión de eventos culturales. Permite visualizar eventos por categoría, agregarlos a favoritos, reservar entradas y publicar nuevos eventos creados por la comunidad.

## Funcionalidades

- Navegación mediante rutas entre las secciones de la aplicación.
- Registro e inicio de sesión de usuarios.
- Listado y filtrado de eventos culturales por categoría.
- Visualización de detalles de cada evento.
- Gestión de eventos favoritos y reservas.
- Creación de eventos mediante un formulario reactivo con validaciones.
- Consumo de una API externa (MockAPI):
  - `GET` para obtener eventos.
  - `POST` para crear eventos.
  - `DELETE` para eliminar eventos creados por usuarios.

## Tecnologías utilizadas

- Angular 21
- TypeScript
- HTML y SCSS
- Angular Router
- Reactive Forms
- HttpClient
- RxJS
- MockAPI

## Requisitos de la consigna implementados

- Ruteo con múltiples secciones.
- Componentes reutilizables.
- Interfaces para el tipado de datos.
- Control de flujo con `@if` y `@for`.
- Comunicación entre componentes mediante un servicio compartido y `@Input` / `@Output`.
- Integración con una API externa mediante `HttpClient`.
- Formulario reactivo con validaciones.

## Ejecución local

1. Clonar el repositorio:

```bash
git clone https://github.com/agustinaTL/LaCultural-Angular.git
```

2. Ingresar a la carpeta del proyecto:

```bash
cd LaCultural
```

3. Instalar las dependencias:

```bash
npm install
```

4. Iniciar la aplicación:

```bash
ng serve
```

Luego, abrir `http://localhost:4200/` en el navegador.

## Enlaces de entrega

- Repositorio GitHub: [LaCultural-Angular](https://github.com/agustinaTL/LaCultural-Angular)
- Proyecto editable en StackBlitz: [Abrir LaCultural en StackBlitz](https://stackblitz.com/github/agustinaTL/LaCultural-Angular)

## Datos del estudiante

- Nombre y apellido: [ToledoLopez,MariaAgustina]
- DNI: [37014857]
- Email: [agustina.toledolopez@gmail.com]
- Sede: [Tandil]
