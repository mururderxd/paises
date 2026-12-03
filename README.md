# paises

CRUD en **Node.js** (Express + MySQL) de la tabla `paises` de la base de datos `Paises_7B`.

## Base de datos

| Tabla | Campos |
|---|---|
| paises | pais_id (PK, auto inc.), pais_descripcion |
| provincias | pro_id (PK, auto inc.), pais_id (FK), pro_descripcion |

Contiene los países de Latinoamérica y las provincias de Argentina.

## Cómo usarlo

```bash
sudo mysql < paises_7b.sql   # crea la base, las tablas y los datos
npm install                  # instala express y mysql2
npm start                    # levanta el servidor
```

Después abrir en el navegador: http://localhost:3000

## API

| Método | Ruta | Acción |
|---|---|---|
| GET | /api/paises | Listar países |
| GET | /api/paises/:id | Ver un país |
| POST | /api/paises | Agregar país |
| PUT | /api/paises/:id | Modificar país |
| DELETE | /api/paises/:id | Eliminar país |
