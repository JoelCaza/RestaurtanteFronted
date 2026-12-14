import { inject, Injectable } from '@angular/core';
import { Plato } from '../models/plato';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })

export class MenuApi {
  private http = inject(HttpClient);
  private url = 'http://restauranteitq.runasp.net/platos';
  platos() {
    return this.http.get<Plato[]>(this.url);
  }
  listar() { return this.http.get<Plato[]>(this.url); }

  obtener(id: number) { return this.http.get<Plato>(`${this.url}/${id}`); }

  // SoloAdmin: el interceptor pone el token

  crear(p: Omit<Plato, 'id'>) {

    return this.http.post<Plato>(this.url, p);

  }
  actualizar(id: number, p: Omit<Plato, 'id'>) {

    return this.http.put<Plato>(`${this.url}/${id}`, p);
  }

  eliminar(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
  
  mensajesDeError(e: any): string {
    if (e.status === 400) {
      return e.error?.mensaje || 'Error de validación';
    }
    if (e.status === 404) {
      return 'No encontrado';
    }
    return 'Error desconocido';
  }
}
