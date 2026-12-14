# Liga Deportiva — Angular + Node.js + MongoDB

## Requisitos
- Node.js (versión LTS)
- MongoDB Atlas y una URI de conexión

## Configuración local
1. Instala dependencias desde la raíz:
   ```bash
   npm install
   ```
2. Copia `.env.example` a `.env` y configura `MONGODB_URI` con tu URI real de MongoDB Atlas.
3. Arranca el backend desde la raíz:
   ```bash
   node backend/server.js
   ```
4. En otra terminal arranca Angular:
   ```bash
   npx ng serve --proxy-config proxy.conf.json
   ```
5. Abre http://localhost:4200

## Datos de demostración
Al iniciar por primera vez, el backend crea usuarios y los 16 partidos de la Liga del Instituto. También elimina únicamente los dos partidos de demostración antiguos (Real Madrid–FC Barcelona y Baskonia–Unicaja) que se insertaban en versiones anteriores. Los partidos personalizados se conservan. La marca `demoLigaIES` evita duplicar los datos en siguientes arranques.

Usuarios de demostración (contraseña `123`):
- `admin`
- `usuario1`
- `capitan1`
- `capitan2`
- `arbitro1`

Cambia las contraseñas antes de publicar el proyecto. Para un despliegue real se deben almacenar contraseñas con hash y proteger las rutas mediante autenticación y autorización en el servidor.

## Build de producción
```bash
npm run build
```

El backend sirve la compilación Angular desde `dist/liga-deportiva/browser` cuando se ha generado el build.
