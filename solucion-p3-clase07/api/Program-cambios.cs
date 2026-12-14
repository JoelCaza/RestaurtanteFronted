// Program.cs · solo lo que cambia (lo demás queda igual)

// NUEVO · 1ra línea: DateTime.Now funciona igual que con SQL Server
AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);

DotNetEnv.Env.TraversePath().Load();   // igual: en Railway no hay .env y no pasa nada
var builder = WebApplication.CreateBuilder(args);

// CAMBIA · el proveedor de EF Core: de SQL Server a PostgreSQL
var cn = builder.Configuration.GetConnectionString("Restaurante");
builder.Services.AddDbContext<RestauranteContext>(o => o.UseNpgsql(cn));

// CAMBIA · CORS: los orígenes permitidos vienen de la configuración
var origenes = (builder.Configuration["App:Origenes"] ?? "http://localhost:4200")
    .Split(',', StringSplitOptions.TrimEntries | StringSplitOptions.RemoveEmptyEntries);
builder.Services.AddCors(o => o.AddPolicy("Angular", p => p
    .WithOrigins(origenes)
    .AllowAnyHeader()
    .AllowAnyMethod()));

// ...JWT, políticas, repositorios y servicios: igual

var app = builder.Build();

// NUEVO · crea las tablas y el primer administrador al arrancar
await Semilla.PrepararAsync(app);

// ...UseCors("Angular"), UseAuthentication, UseAuthorization, los Map...: igual
app.Run();
