import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { MenuApi } from '../../services/menu-api';
import { Plato } from '../../models/plato';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-plato-lista',
  styleUrl: './plato-lista.css',
  templateUrl: './plato-lista.html',
})
export class PlatoLista {
  private api = inject(MenuApi);

  platos = signal<Plato[]>([]);
  cargando = signal(true);
  error = signal('');
  porBorrar = signal<number | null>(null); // id del plato que está pidiendo confirmación

  constructor() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set('');
    this.api.listar().subscribe({
      next: lista => {
        this.platos.set(lista);
        this.cargando.set(false);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(this.api.mensajesDeError(e));
        this.cargando.set(false);
      },
    });
  }

  borrar(id: number) {
    this.api.eliminar(id).subscribe({
      next: () => {
        // 204: la API ya lo borró; lo quitamos de la tabla sin volver a pedir la lista
        this.platos.update(lista => lista.filter(p => p.id !== id));
        this.porBorrar.set(null);
      },
      error: (e: HttpErrorResponse) => {
        this.error.set(this.api.mensajesDeError(e)); // 403: tu rol no puede borrar
        this.porBorrar.set(null);
      },
    });
  }
}
