import { Routes } from '@angular/router';
import { CartaP } from './carta-p/carta-p';
import { Inicio } from './inicio';
import { Pedido } from './pedido/pedido';
import { Login } from './paginas/login/login';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'carta', component: CartaP ,canActivate: [authGuard] } ,
  { path: 'pedido', component: Pedido },
  {path:'login', component: Login}
];
