// Lo que la API espera recibir (NuevoPedido en C#)
export interface ItemPedido {
  platoId: number;
  cantidad: number;
}

export interface NuevoPedido {
  mesaNumero: number;
  observacion: string | null;
  items: ItemPedido[];
}

// Lo que la API responde (PedidoDto en C#)
export interface PedidoDto {
  id: number;
  mesa: number;
  estado: string; // Pendiente · Confirmado · EnPreparacion · Listo · Entregado
  total: number;
}
