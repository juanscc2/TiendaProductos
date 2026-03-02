# 🛍️ Tienda de Productos - Full Stack Application

Una aplicación full-stack moderna para la gestión de una tienda de productos con autenticación segura usando JWT, roles de usuario (Admin/User) y una interfaz profesional con React y Vite.

## 📋 Tabla de Contenidos

- [Descripción General](#descripción-general)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Características](#características)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación](#instalación)
- [Uso](#uso)
- [API Endpoints](#api-endpoints)
- [Cambios Recientes](#cambios-recientes)
- [Credenciales de Prueba](#credenciales-de-prueba)
- [Contribuciones](#contribuciones)

---

## 📌 Descripción General

**Tienda de Productos** es una aplicación completa que combina:

- **Backend**: Spring Boot con autenticación JWT y control de roles
- **Frontend**: React + Vite con interfaz profesional y responsive
- **Base de Datos**: H2 in-memory para desarrollo
- **Seguridad**: Spring Security con JWT tokens de 24 horas

La aplicación permite a los usuarios:
- ✅ Registrarse e iniciar sesión
- ✅ Navegar un catálogo de productos
- ✅ Ver detalles de productos con información de stock
- ✅ Búsqueda de productos por nombre
- ✅ Búsqueda por ID de producto
- ✅ Control de acceso basado en roles

---

## 🛠️ Tecnologías Utilizadas

### Backend
- **Java 21** - Lenguaje de programación
- **Spring Boot 4.0.1** - Framework principal
- **Spring Security** - Autenticación y autorización
- **Spring Data JPA** - Acceso a datos
- **JWT (jjwt 0.12.3)** - Tokens seguros
- **Lombok** - Anotaciones para reducir verbosidad
- **H2 Database** - Base de datos en memoria
- **Maven** - Gestor de dependencias

### Frontend
- **React 18.2.0** - Biblioteca de UI
- **Vite 5.1.0** - Bundler y dev server
- **React Router DOM 6.17.0** - Enrutamiento
- **CSS3** - Estilos personalizados
- **JavaScript ES6+** - Lógica de la aplicación

---

## ✨ Características

### 🔐 Autenticación y Autorización
- Registro de nuevos usuarios
- Login seguro con JWT
- Tokens con expiración de 24 horas
- Sistema de roles (ADMIN, USER)
- Protección de rutas basada en roles

### 📦 Gestión de Productos
- Listado completo de productos
- Búsqueda por nombre (filtro en tiempo real)
- Búsqueda por ID de producto
- Información detallada de stock
- Indicadores visuales de disponibilidad

### 🎨 Interfaz Profesional
- Diseño responsive (mobile, tablet, desktop)
- Paleta de colores azul claro profesional
- Animaciones suaves
- Loading states y manejo de errores
- Header con información del usuario autenticado

### 🔒 Seguridad
- Encriptación de contraseñas con BCrypt
- CORS configurado
- Filtros de autenticación en cada petición
- Validación de tokens

---

## 📁 Estructura del Proyecto

```
tiendaproductos/
├── src/
│   ├── main/
│   │   ├── java/com/tiendaproductos/tiendaproductos/
│   │   │   ├── Config/
│   │   │   │   ├── JwtTokenProvider.java       # Generación/validación de JWT
│   │   │   │   ├── JwtAuthenticationFilter.java # Filtro de autenticación
│   │   │   │   └── SecurityConfig.java         # Configuración de seguridad
│   │   │   ├── Controller/
│   │   │   │   ├── AuthController.java         # Login y registro
│   │   │   │   └── ProductsController.java     # Endpoints de productos
│   │   │   ├── Service/
│   │   │   │   ├── AuthService.java            # Lógica de autenticación
│   │   │   │   ├── IProductoService.java       # Interfaz de servicios
│   │   │   │   └── ProductoServiceImpl.java     # Implementación
│   │   │   ├── Repository/
│   │   │   │   ├── IUsuarioRepository.java     # Acceso a usuarios
│   │   │   │   └── IProductoRepository.java    # Acceso a productos
│   │   │   ├── Model/
│   │   │   │   ├── Usuario.java                # Entidad de usuario
│   │   │   │   ├── Producto.java               # Entidad de producto
│   │   │   │   └── Dtos/
│   │   │   │       ├── LoginRequestDto.java
│   │   │   │       ├── AuthResponseDto.java
│   │   │   │       └── ProductoDtoResponse.java
│   │   │   └── TiendaproductosApplication.java # Main
│   │   └── resources/
│   │       ├── application.properties          # Configuración
│   │       └── data.sql                        # Datos iniciales
│   └── test/
│       └── java/com/tiendaproductos/tiendaproductos/
│           ├── Controller/
│           │   └── ProductsControllerTest.java
│           └── Service/
│               └── ProductoServiceImplTest.java
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx                       # Pantalla de login
│   │   │   ├── Register.jsx                    # Pantalla de registro
│   │   │   ├── ProductList.jsx                 # Listado de productos
│   │   │   ├── ProductDetail.jsx               # Detalle de producto
│   │   │   └── ProtectedRoute.jsx              # Rutas protegidas
│   │   ├── context/
│   │   │   └── AuthContext.jsx                 # Context de autenticación
│   │   ├── App.jsx                             # Componente principal
│   │   ├── main.jsx                            # Entry point
│   │   └── styles.css                          # Estilos globales
│   ├── index.html
│   ├── vite.config.mjs                        # Configuración de Vite
│   ├── package.json
│   └── README.md
├── pom.xml                                     # Configuración Maven
├── mvnw / mvnw.cmd                            # Maven Wrapper
└── README.md
```

---

## 🚀 Instalación

### Requisitos Previos
- **Java 21** instalado
- **Node.js 16+** instalado
- **npm 8+** instalado
- **Git** instalado

### Pasos

1. **Clonar el repositorio**
```bash
git clone <tu-repositorio>
cd tiendaproductos
```

2. **Configurar Backend**
```bash
# (Opcional) Configurar variables en application.properties si es necesario
# Los JWT secrets ya están definidos por defecto
```

3. **Configurar Frontend**
```bash
cd frontend
npm install
```

4. **Levantar el Backend**
```bash
# En la raíz del proyecto
./mvnw.cmd spring-boot:run
# O si tienes Maven instalado globalmente:
# mvn spring-boot:run
```

El backend estará disponible en:
```
http://localhost:8080
```

5. **Levantar el Frontend** (en otra terminal)
```bash
cd frontend
npm run dev
```

El frontend estará disponible en:
```
http://localhost:5173
```

---

## 💻 Uso

### Flujo de Aplicación

1. **Acceder a la aplicación**
   - Abre `http://localhost:5173` en tu navegador
   - Serás redirigido automáticamente a `/login`

2. **Registrarse (Opcional)**
   - Click en "Regístrate aquí"
   - Completa el formulario con:
     - Nombre completo
     - Email único
     - Contraseña (min. 6 caracteres)
   - Se creará una cuenta con rol USER

3. **Iniciar Sesión**
   - Ingresa email y contraseña
   - Se generará un JWT token válido 24 horas
   - El token se almacena en `localStorage`

4. **Navegar Catálogo**
   - Verás listado de productos con stock
   - Puedes buscar por nombre
   - Haz click en "Ver Detalle" para más info

5. **Ver Detalle de Producto**
   - Información completa del producto
   - Estado de stock visual
   - Opción de búsqueda por ID

6. **Cerrar Sesión**
   - Haz click en "Cerrar sesión" en el header
   - Se eliminan token y datos locales
   - Redirección a login

---

## 📡 API Endpoints

### Autenticación

#### POST `/auth/login`
Inicia sesión con email y contraseña.

**Request:**
```json
{
  "email": "user@tienda.com",
  "password": "user123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "tipo": "Bearer",
  "id": 1,
  "nombre": "Usuario Test",
  "email": "user@tienda.com",
  "rol": "USER"
}
```

#### POST `/auth/register`
Registra un nuevo usuario.

**Request:**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "securepass123"
}
```

**Response (201 Created):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "tipo": "Bearer",
  "id": 3,
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "rol": "USER"
}
```

### Productos

#### GET `/productos/list`
Obtiene el listado de todos los productos.

**Response (200 OK):**
```json
[
  {
    "nombre": "Laptop Dell",
    "stock": 15
  },
  {
    "nombre": "Mouse Logitech",
    "stock": 50
  }
]
```

#### GET `/productos/{id}`
Obtiene el detalle de un producto específico.

**Response (200 OK):**
```json
{
  "nombre": "Laptop Dell",
  "stock": 15
}
```

---

## 📝 Cambios Recientes (v1.0.0)

### ✅ Sistema de Autenticación JWT
- ✨ Implementación completa de Spring Security
- 🔐 Generación y validación de JWT tokens
- 🕐 Tokens con expiración de 24 horas
- 👥 Sistema de roles ADMIN y USER
- 🔒 Encriptación de contraseñas con BCrypt
- 🛡️ Filtro de autenticación en todas las peticiones

### ✅ Componentes de Autenticación (React)
- 📝 Pantalla de Login profesional
- 📋 Formulario de Registro completo
- 🔐 AuthContext para estado global
- 🚫 ProtectedRoute para rutas seguras
- 💾 Almacenamiento de token en localStorage

### ✅ Actualización de Entidades
- 🏢 Nueva entidad Usuario con roles
- 🆔 Actualización de Producto (nombre en lugar de name)
- 📊 DTOs para Login y AuthResponse
- 📦 DTOs para respuestas de API

### ✅ Configuración de Seguridad
- 🌐 CORS configurado para desarrollo
- 🔌 Proxy en Vite para `/auth` y `/productos`
- 🔑 JWT Secret almacenado en properties
- ⚙️ SessionCreationPolicy: STATELESS

### ✅ Actualización de Estilos
- 🎨 Nueva paleta de colores azul claro profesional
- 💙 Cambio de gradiente de morado a azul (`#4A90E2` - `#357ABD`)
- ✨ Colores más claros y menos invasivos
- 📱 Estilos responsive mejorados
- ⚡ Animaciones y transiciones suaves

### ✅ Datos Iniciales (data.sql)
- 👤 Usuario Admin: `admin@tienda.com` / `admin123`
- 👤 Usuario Test: `user@tienda.com` / `user123`
- 📦 5 productos de ejemplo pre-cargados

---

## 🔐 Credenciales de Prueba

### Cuenta Admin
```
Email:    admin@tienda.com
Password: admin123
Rol:      ADMIN
```

### Cuenta Usuario
```
Email:    user@tienda.com
Password: user123
Rol:      USER
```

> ⚠️ **Nota**: Las contraseñas están encriptadas en la BD con BCrypt

---

## 🎯 Paleta de Colores

### Colores Profesionales Actualizados

| Color | Código | Uso |
|-------|--------|-----|
| 🔵 Azul Principal | `#4A90E2` | Botones, links, headers |
| 🔵 Azul Oscuro | `#357ABD` | Gradientes, bordes |
| ⚫ Azul Muy Oscuro | `#2E5C8A` | Títulos principales |
| ⚪ Fondo Claro | `#F5F7FA` | Fondos de secciones |
| ☁️ Hover | `#F0F4F8` | Estados hover, backgrounds |

---

## 📦 Dependencias Principales

### Backend (pom.xml)
```xml
- org.springframework.boot:spring-boot-starter-web
- org.springframework.boot:spring-boot-starter-data-jpa
- org.springframework.boot:spring-boot-starter-security
- io.jsonwebtoken:jjwt (0.12.3)
- org.projectlombok:lombok
- com.h2database:h2
```

### Frontend (package.json)
```json
- react@18.2.0
- react-dom@18.2.0
- react-router-dom@6.17.0
- vite@5.1.0
```

---

## 🧪 Testing

### Ejecutar Tests del Backend
```bash
./mvnw.cmd test
# O
mvn test
```

### Tests Disponibles
- `ProductsControllerTest.java` - Pruebas del controlador de productos
- `ProductoServiceImplTest.java` - Pruebas del servicio de productos
- `TiendaproductosApplicationTests.java` - Tests de contexto

---

## 🔧 Configuración

### Frontend (vite.config.mjs)
```javascript
proxy: {
  '/productos': { target: 'http://localhost:8080', changeOrigin: true },
  '/auth': { target: 'http://localhost:8080', changeOrigin: true }
}
```

### Backend (application.properties)
```properties
spring.application.name=tiendaproductos
spring.datasource.url=jdbc:h2:mem:testdb
spring.jpa.hibernate.ddl-auto=create
jwt.secret=miClaveSecretaMuySeguraParaTokenJWTPorFavor2024EnSpringBoot
jwt.expiration=86400000
```

---

## 📚 Próximas Mejoras

- [ ] Carrito de compras
- [ ] Panel de admin para gestión de productos
- [ ] Órdenes y compras
- [ ] Paginación de productos
- [ ] Filtros avanzados
- [ ] Base de datos persistente (MySQL/PostgreSQL)
- [ ] Notificaciones por email
- [ ] Sistema de reviews y calificaciones
- [ ] Integración de pagos

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver archivo `LICENSE` para más detalles.

---

## 👨‍💻 Autor

Desarrollado como una aplicación full-stack moderna de demostración con las mejores prácticas en Spring Boot y React.

---

## 📞 Contacto

Para preguntas o sugerencias, abre un issue en el repositorio.

---

## 📌 Notas Importantes

- ✅ La aplicación usa H2 Database en memoria (se reinicia al cerrar)
- ✅ Los tokens JWT expiran después de 24 horas
- ✅ Las contraseñas se encriptan con BCrypt
- ✅ CORS está habilitado para `localhost:5173`
- ✅ Todos los endpoints excepto `/auth` requieren autenticación

---

**Última actualización**: Marzo 1, 2026  
**Versión**: 1.0.0  
**Estado**: ✅ En desarrollo activo
