# Etapa 1 · compilar: imagen con el SDK de .NET
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src
COPY *.csproj ./
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /app

# Etapa 2 · ejecutar: imagen liviana, solo el runtime de ASP.NET Core
FROM mcr.microsoft.com/dotnet/aspnet:9.0
WORKDIR /app
COPY --from=build /app .
# Railway entrega el puerto en la variable PORT (8080 si no existe)
CMD ASPNETCORE_URLS=http://0.0.0.0:${PORT:-8080} dotnet RestApi.dll
