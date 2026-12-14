import { Plato } from './plato';

// Una línea del carrito: qué plato y cuántos
export interface ItemCarrito {
  plato: Plato;
  cantidad: number;
}
