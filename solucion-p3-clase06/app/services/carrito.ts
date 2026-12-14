import { Injectable, signal, computed, effect } from '@angular/core';
import { Plato } from '../models/plato';
import { ItemCarrito } from '../models/carrito';

@Injectable({ providedIn: 'root' })
export class Carrito {
  // Lo que hay en el carrito. Arranca con lo guardado en el navegador.
  items = signal<ItemCarrito[]>(JSON.parse(localStorage.getItem('carrito') ?? '[]'));

  // NUEVO: la mesa del QR (null = todavía no escaneó)
  mesa = signal<number | null>(Number(localStorage.getItem('mesa')) || null);

  // Se recalculan solos cuando cambia items
  cantidad = computed(() => this.items().reduce((suma, i) => suma + i.cantidad, 0));
  total = computed(() => this.items().reduce((suma, i) => suma + i.plato.precio * i.cantidad, 0));

  constructor() {
    // Cada vez que cambia items, se guarda: si recargas la página, el carrito sigue ahí
    effect(() => localStorage.setItem('carrito', JSON.stringify(this.items())));
  }

  // NUEVO: la carta la llama cuando la URL trae ?mesa=5
  ponerMesa(numero: number) {
    this.mesa.set(numero);
    localStorage.setItem('mesa', String(numero));
  }

  agregar(plato: Plato) {
    this.items.update(lista => {
      const yaEsta = lista.find(i => i.plato.id === plato.id);
      return yaEsta
        ? lista.map(i => (i.plato.id === plato.id ? { ...i, cantidad: i.cantidad + 1 } : i)) // suma 1
        : [...lista, { plato, cantidad: 1 }];                                                   // fila nueva
    });
  }

  // delta = +1 o -1. Si llega a 0, la fila desaparece.
  cambiar(id: number, delta: number) {
    this.items.update(lista =>
      lista
        .map(i => (i.plato.id === id ? { ...i, cantidad: i.cantidad + delta } : i))
        .filter(i => i.cantidad > 0)
    );
  }

  quitar(id: number) {
    this.items.update(lista => lista.filter(i => i.plato.id !== id));
  }

  vaciar() {
    this.items.set([]);
  }
}
