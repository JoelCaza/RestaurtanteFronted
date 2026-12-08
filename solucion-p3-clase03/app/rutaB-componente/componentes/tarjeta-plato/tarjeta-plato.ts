import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Plato } from '../../models/plato';

// ng g c componentes/tarjeta-plato
@Component({
  selector: 'app-tarjeta-plato',
  imports: [CurrencyPipe],
  template: `
    <article class="plato">
      <h2>{{ plato().nombre }}</h2>
      <p>{{ plato().descripcion }}</p>
      <b>{{ plato().precio | currency }}</b>
      <button type="button" (click)="agregar.emit(plato())">Agregar al pedido</button>
    </article>
  `,
  styles: `
    .plato { max-width: 500px; margin: 15px auto; padding: 20px 24px; background: #fff;
             border-radius: 12px; border-left: 5px solid #3498db; box-shadow: 0 4px 12px rgba(0,0,0,.08); }
    h2 { margin: 0 0 8px; color: #34495e; font-size: 20px; }
    b { color: #27ae60; }
    button { margin-top: 10px; display: block; padding: 8px 14px; border: 0; border-radius: 8px;
             background: #3498db; color: #fff; cursor: pointer; }
  `,
})
export class TarjetaPlato {
  plato = input.required<Plato>();   // ENTRA del padre:  [plato]="p"
  agregar = output<Plato>();         // SALE hacia el padre: (agregar)="..."
}
