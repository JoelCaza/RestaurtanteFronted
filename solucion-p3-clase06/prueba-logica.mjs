// Reproduce la lógica de pedido.ts, panel-pedidos.ts y el backend (CrearAsync + Flujo de C#)
const assert=(c,m)=>{if(!c){console.log('FALLA',m);process.exit(1)}console.log('ok',m)};
const platosBD={1:{id:1,nombre:'Seco de pollo',precio:5,disponible:1},2:{id:2,nombre:'Encebollado',precio:4.5,disponible:1},3:{id:3,nombre:'Jugo',precio:1.5,disponible:1}};
const mesas=[1,2,3,4,5];let pedidos=[];let sig=1;
const E={P:'Pendiente',C:'Confirmado',EP:'EnPreparacion',L:'Listo',En:'Entregado'};
const Flujo={Pendiente:['Confirmado','Mesero'],Confirmado:['EnPreparacion','Cocina'],EnPreparacion:['Listo','Cocina'],Listo:['Entregado','Mesero']};
function api_post(np){
 if(!np.items||!np.items.length)return {status:400,error:{mensaje:'El pedido no tiene platos.'}};
 if(np.items.some(i=>i.cantidad<1||i.cantidad>20))return {status:400,error:{mensaje:'Cada cantidad va de 1 a 20.'}};
 if(!mesas.includes(np.mesaNumero))return {status:404,error:{mensaje:`No existe la mesa ${np.mesaNumero}.`}};
 const ids=[...new Set(np.items.map(i=>i.platoId))];const f=ids.filter(id=>!platosBD[id]);
 if(f.length)return {status:400,error:{mensaje:'Platos no disponibles: '+f.join(', ')+'.'}};
 const p={id:sig++,mesa:np.mesaNumero,estado:E.P,obs:np.observacion,det:np.items.map(i=>({...i,pu:platosBD[i.platoId].precio}))};pedidos.push(p);
 return {status:201,body:dto(p)};}
const dto=p=>({id:p.id,mesa:p.mesa,estado:p.estado,total:p.det.reduce((s,d)=>s+d.cantidad*d.pu,0)});
const activos=()=>pedidos.filter(p=>p.estado!==E.En).map(dto);
function avanzar(id,rol){const p=pedidos.find(x=>x.id===id);if(!p)return{status:404,error:{mensaje:`No existe el pedido ${id}.`}};
 const s=Flujo[p.estado];if(!s)return{status:409,error:{mensaje:'El pedido ya fue entregado.'}};if(s[1]!==rol)return{status:409,error:{mensaje:'Ahora le toca a: '+s[1]+'.'}};p.estado=s[0];return{status:200,body:dto(p)};}
// frontend
const mensajeDeError=e=>e.status===0?'La API no responde. ¿Está encendida en el puerto 5205?':e.status===403?'Tu rol no puede hacer esto.':(e.error?.mensaje??`Error inesperado (${e.status}).`);
let items=[];const agregar=pl=>{const y=items.find(i=>i.plato.id===pl.id);items=y?items.map(i=>i.plato.id===pl.id?{...i,cantidad:i.cantidad+1}:i):[...items,{plato:pl,cantidad:1}]};
const total=()=>items.reduce((s,i)=>s+i.plato.precio*i.cantidad,0);
// mesa desde query
const qp=u=>Number(new URL(u).searchParams.get('mesa'));let mesa=null;
for(const u of ['http://localhost:4200/menu','http://localhost:4200/menu?mesa=abc']){const m=qp(u);if(m>0)mesa=m}
assert(mesa===null,'sin ?mesa o con texto no pone mesa (Number(null)=0, NaN>0 false)');
const m=qp('http://localhost:4200/menu?mesa=5');if(m>0)mesa=m;assert(mesa===5,'?mesa=5 → mesa 5');
assert((Number(null)||null)===null && (Number('5')||null)===5,'lectura de localStorage mesa');
agregar(platosBD[1]);agregar(platosBD[1]);agregar(platosBD[3]);
const obs='  sin ají ';const nuevo={mesaNumero:mesa,observacion:obs.trim()||null,items:items.map(i=>({platoId:i.plato.id,cantidad:i.cantidad}))};
assert(JSON.stringify(nuevo)==='{"mesaNumero":5,"observacion":"sin ají","items":[{"platoId":1,"cantidad":2},{"platoId":3,"cantidad":1}]}','JSON igual al de la clase 6 (II parcial)');
let r=api_post(nuevo);assert(r.status===201&&r.body.total===total()&&r.body.estado==='Pendiente','201 y el total de la API = total del carrito ('+r.body.total+')');
items=[];
r=api_post({mesaNumero:99,observacion:null,items:[{platoId:1,cantidad:1}]});assert(r.status===404&&mensajeDeError(r)==='No existe la mesa 99.','mesa inexistente → 404 con mensaje');
r=api_post({mesaNumero:5,observacion:null,items:[]});assert(mensajeDeError(r)==='El pedido no tiene platos.','vacío → 400');
r=api_post({mesaNumero:5,observacion:null,items:[{platoId:1,cantidad:25}]});assert(mensajeDeError(r)==='Cada cantidad va de 1 a 20.','25 → 400');
assert(mensajeDeError({status:0})==='La API no responde. ¿Está encendida en el puerto 5205?','API apagada');
// panel
const SIG={Pendiente:{accion:'Confirmar',rol:'Mesero'},Confirmado:{accion:'Preparar',rol:'Cocina'},EnPreparacion:{accion:'Marcar listo',rol:'Cocina'},Listo:{accion:'Entregar',rol:'Mesero'}};
for(const [e,[n,rol]] of Object.entries(Flujo))assert(SIG[e].rol===rol,'SIGUIENTE coincide con Flujo C# en '+e);
let lista=activos();const meToca=(p,rol)=>!!SIG[p.estado]&&SIG[p.estado].rol===rol;
assert(meToca(lista[0],'Mesero')&&!meToca(lista[0],'Cocina')&&!meToca(lista[0],'Administrador'),'Pendiente: solo el mesero ve el botón');
r=avanzar(1,'Cocina');assert(r.status===409&&mensajeDeError(r)==='Ahora le toca a: Mesero.','cocina adelantándose → 409');
const paso=(rol)=>{const r=avanzar(1,rol);lista=lista.map(x=>x.id===r.body.id?r.body:x).filter(x=>x.estado!=='Entregado');return r.body.estado};
assert(paso('Mesero')==='Confirmado'&&paso('Cocina')==='EnPreparacion'&&paso('Cocina')==='Listo','avanza por la máquina de estados');
assert(paso('Mesero')==='Entregado'&&lista.length===0&&activos().length===0,'Entregado sale del panel y de /activos');
const cols=['Pendiente','Confirmado','EnPreparacion','Listo'];api_post({mesaNumero:2,observacion:null,items:[{platoId:2,cantidad:1}]});
const c=cols.map(e=>({e,n:activos().filter(p=>p.estado===e).length}));assert(c[0].n===1&&c[1].n===0,'columnas por estado');
console.log('TODO OK');
