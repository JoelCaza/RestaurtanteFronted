import { inject, Injectable } from '@angular/core';
import { Plato } from '../models/plato';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })

export class MenuApi {

  private http = inject(HttpClient);

  private url = 'http://localhost:5205/platos';

 

  platos() {

    return this.http.get<Plato[]>(this.url);

  }

}
