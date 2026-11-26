Sistema de Cine - Backend (Actividad 4.1)

Descripción:
Sistema de gestión de cine desarrollado con Node.js, Express, MySQL y plantillas EJS.
Incluye autenticación y control de acceso basado en roles con JWT y Cookies de sesión.

Programas usados:
- Node.js v18+
- MySQL 8.0
- npm

Instalacion:
1. Clonar el repositorio.
2. Ejecutar: npm install
3. Crear archivo .env en la raiz con la siguiente estructura:

PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=cine_db
JWT_SECRET=cambiarFraseSecreta
JWT_EXPIRES_IN=8h

4. Ejecutar migracion: npm run migrate
   (crea la base de datos, tablas y usuario admin inicial: admin@cine.com / admin123)

5. Iniciar servidor: npm start
   (o npm run dev para desarrollo con nodemon)

Entidades del sistema (con operaciones CRUD completas y vistas EJS):
- Películas: /vistas/peliculas
- Salas: /vistas/salas
- Funciones: /vistas/funciones
- Tickets: /vistas/tickets
- Reservaciones: /vistas/reservaciones
- Usuarios: /vistas/usuarios

Autenticación y Roles:
- Roles disponibles: admin, empleado, cliente.
- Iniciar sesión: /vistas/login (guarda cookie de sesión y token JWT).
- Registro: /vistas/register
- Cierre de sesión: /auth/logout
- Las operaciones protegidas verifican el token JWT por cabecera Authorization o por cookie de sesión.

Endpoints API REST:
- Auth: POST /auth/register, POST /auth/login, GET /auth/logout
- Películas: GET /peliculas, GET /peliculas/grupo/ultimas5, GET /peliculas/:id, POST /peliculas/create, PUT /peliculas/update/:id, DELETE /peliculas/delete/:id
- Salas: GET /salas, GET /salas/:id, POST /salas/create, PUT /salas/update/:id, DELETE /salas/delete/:id
- Funciones: GET /funciones, GET /funciones/:id, POST /funciones/create, PUT /funciones/update/:id, DELETE /funciones/delete/:id
- Tickets: GET /tickets, GET /tickets/:id, POST /tickets/create, PUT /tickets/update/:id, DELETE /tickets/delete/:id
- Reservaciones: GET /reservaciones, GET /reservaciones/:id, GET /reservaciones/busqueda/fecha, POST /reservaciones/create, PUT /reservaciones/update/:id, DELETE /reservaciones/delete/:id, DELETE /reservaciones/delete-relation/:id/ticket
- Usuarios: GET /usuarios, GET /usuarios/:id, POST /usuarios/create, PUT /usuarios/update/:id, DELETE /usuarios/delete/:id
