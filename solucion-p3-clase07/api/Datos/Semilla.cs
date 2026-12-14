using Microsoft.EntityFrameworkCore;
using RestApi.Entidades;

namespace RestApi.Datos;

// Prepara la base al arrancar la API: crea las tablas y los datos mínimos
public static class Semilla
{
    public static async Task PrepararAsync(WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<RestauranteContext>();
        var cfg = app.Configuration;

        // 1. Aplica las migraciones que falten (en Railway la base empieza vacía)
        await db.Database.MigrateAsync();

        // 2. El primer administrador (el huevo y la gallina): sus datos vienen de variables
        if (!await db.Usuarios.AnyAsync())
        {
            var clave = cfg["Semilla:AdminPassword"]
                ?? throw new InvalidOperationException("Falta la variable Semilla__AdminPassword.");
            db.Usuarios.Add(new Usuario
            {
                Nombre = "Administrador",
                Correo = (cfg["Semilla:AdminCorreo"] ?? "admin@itq.ec").Trim().ToLower(),
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(clave),
                Rol = Roles.Administrador,
            });
        }

        // 3. Mesas 1 a 6 (para los QR)
        if (!await db.Mesas.AnyAsync())
        {
            for (var n = 1; n <= 6; n++)
                db.Mesas.Add(new Mesa { Numero = n, Capacidad = 4 });
        }

        // 4. Categorías: los platos los crea el administrador desde Angular
        if (!await db.Categorias.AnyAsync())
        {
            db.Categorias.AddRange(
                new Categoria { Nombre = "Platos fuertes" },
                new Categoria { Nombre = "Bebidas" },
                new Categoria { Nombre = "Postres" });
        }

        await db.SaveChangesAsync();
    }
}
