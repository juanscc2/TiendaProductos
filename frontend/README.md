Frontend React + Vite para TiendaProductos

Requisitos:
- Node.js (>=18) y npm

Comandos:

Instalar dependencias:

```bash
cd frontend
npm install
```

Desarrollo (servidor Vite):

```bash
npm run dev
```

Build para producción:

```bash
npm run build
```

Servir build desde Spring Boot:

- Después de `npm run build`, copiar `frontend/dist` dentro de `src/main/resources/static` del proyecto Spring Boot para que los archivos estén disponibles cuando se arranque la app.

Ejemplo (Windows PowerShell):

```powershell
npm run build
# desde la carpeta raíz del repo
Remove-Item -Recurse -Force src\main\resources\static\* -ErrorAction SilentlyContinue
Copy-Item -Path frontend\dist\* -Destination src\main\resources\static -Recurse
```

Notas:
- La API de lista (`GET /productos/list`) devuelve DTOs sin `id`. Para ver detalle por `id` hay que ingresar manualmente el `id` o ajustar el backend para incluir `id` en la respuesta de lista.
- Para una UX mejor, recomiendo modificar el backend para que la lista incluya `productId`.
