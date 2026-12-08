import { Component, computed, inject, signal } from '@angular/core';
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
  porBorrar = signal<number | null>(null);

  // NUEVO · lo que escribe el usuario
  busqueda = signal('');
  categoria = signal('');

  // NUEVO · computed: se recalcula solo cuando cambia platos, busqueda o categoria
  categorias = computed(() => [...new Set(this.platos().map(p => p.categoria))]);

  filtrados = computed(() => {
    const texto = this.busqueda().toLowerCase();
    return this.platos().filter(p =>
      p.nombre.toLowerCase().includes(texto) &&
      (this.categoria() === '' || p.categoria === this.categoria())
    );
  });

  constructor() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.api.listar().subscribe({
      next: lista => { this.platos.set(lista); this.cargando.set(false); },
      error: (e: HttpErrorResponse) => { this.error.set(this.api.mensajesDeError(e)); this.cargando.set(false); },
    });
  }

  borrar(id: number) {
    this.api.eliminar(id).subscribe({
      next: () => { this.platos.update(l => l.filter(p => p.id !== id)); this.porBorrar.set(null); },
      error: (e: HttpErrorResponse) => { this.error.set(this.api.mensajesDeError(e)); this.porBorrar.set(null); },
    });
  }
}
