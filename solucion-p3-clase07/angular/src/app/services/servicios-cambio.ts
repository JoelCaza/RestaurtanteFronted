// En cada servicio: la URL base sale del environment
import { environment } from '../../environments/environment';

// services/auth.ts
private url = environment.apiUrl + '/auth';

// services/menu-api.ts
private url = environment.apiUrl + '/platos';

// services/pedido-api.ts
private url = environment.apiUrl + '/pedidos';
