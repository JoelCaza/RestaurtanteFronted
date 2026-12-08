import { Routes } from '@angular/router';
import { CartaP } from './carta-p/carta-p';
import { Inicio } from './inicio';
import { Pedido } from './pedido/pedido';
import { Login } from './paginas/login/login';
import { authGuard } from './auth.guard';
import { PlatoForm } from './pages/plato-form/plato-form';
import { rolGuard } from './rolguard';
import { SinPermiso } from './paginas/sin-permiso/sin-permiso';

const SoloAdmin = {

  canActivate: [authGuard, rolGuard],

  data: { roles: ['Administrador'] }

};



export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'carta', component: CartaP },
  { path: 'pedido', component: Pedido },
  { path: 'admin/platos', component: PlatoForm,  ...SoloAdmin  },
  { path: 'admin/platos/:id', component: PlatoForm,  ...SoloAdmin },
  {path : 'sinpermiso', component:SinPermiso },
  { path: 'login', component: Login }
];
