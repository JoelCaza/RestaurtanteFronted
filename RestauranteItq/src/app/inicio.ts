import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from './services/auth';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  template: `
    <h1>Hola, Mundo</h1>
    <p>Estudiantes bienvenidos</p>
    <button type="button" routerLink="/carta">Ver carta</button>
    <button type="button" routerLink="/pedido">Ver pedido</button>
    <button type="button" routerLink="/login">Iniciar sesión</button>
    <button  (click)="cerrarSesion()">Cerrar sesión</button>
  `,
})
export class Inicio {
  Auth = inject(Auth);

  cerrarSesion() {
    this.Auth.salir();
  }

}
