import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MenuApi } from '../services/menu-api';
import { Carrito } from '../services/carrito';
@Component({
  selector: 'app-carta-p',
  imports: [RouterLink, CurrencyPipe],
  styleUrl: './carta-p.css',
  templateUrl: './carta-p.html',
})
export class CartaP {
  private api = inject(MenuApi);
  private ruta = inject(ActivatedRoute);
  carrito = inject(Carrito); // público: el HTML lo usa

  platos = toSignal(this.api.platos(),

    { initialValue: [] });

  constructor() {
    // El QR abre /menu?mesa=5 → guardamos la mesa en el carrito
    const mesa = Number(this.ruta.snapshot.queryParamMap.get('mesa'));
    if (mesa > 0) {
      this.carrito.ponerMesa(mesa);
    }
  }

}
