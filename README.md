# 🛍️ Marketplace Frontend

Frontend completo en React para aplicación de compra y venta de productos.

## 🚀 Instalación Rápida

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env
# Editar .env con la URL de tu backend

# 3. Iniciar en desarrollo
npm run dev
```

## 📦 Tecnologías Utilizadas

- **React 18** - Framework principal
- **React Router DOM** - Navegación entre páginas
- **Bootstrap 5** - Estilos y componentes UI
- **Axios** - Peticiones HTTP
- **React Toastify** - Notificaciones
- **React Icons** - Íconos
- **Vite** - Build tool

## 📁 Estructura del Proyecto

```
src/
├── components/         # Componentes reutilizables
│   ├── Navbar.jsx     # Barra de navegación
│   ├── PostCard.jsx   # Tarjeta de producto
│   └── ProtectedRoute.jsx  # Protección de rutas
├── pages/             # Páginas de la aplicación
│   ├── Home.jsx       # Página principal
│   ├── Login.jsx      # Inicio de sesión
│   ├── Register.jsx   # Registro
│   ├── Profile.jsx    # Perfil de usuario
│   ├── CreatePost.jsx # Crear publicación
│   ├── MyPosts.jsx    # Mis publicaciones
│   ├── PostDetail.jsx # Detalle de producto
│   └── Favorites.jsx  # Favoritos
├── context/           # Contextos de React
│   └── AuthContext.jsx  # Manejo de autenticación
├── services/          # Servicios de API
│   └── api.js         # Cliente HTTP
├── App.jsx            # Componente principal
└── main.jsx           # Punto de entrada
```

## 🎯 Cumplimiento Hito 2

✅ **1. Proyecto creado con NPM** (1 punto)
- Proyecto inicializado con Vite
- Todas las dependencias instaladas

✅ **2. React Router** (3 puntos)
- 8 rutas configuradas
- Rutas públicas y privadas separadas
- Navegación con Link y useNavigate

✅ **3. Componentes reutilizables** (1 punto)
- PostCard con props dinámicas
- Navbar compartida
- ProtectedRoute para rutas privadas

✅ **4. Uso de Hooks** (2 puntos)
- useState para estado local
- useEffect para efectos
- useNavigate para navegación
- useParams para parámetros de ruta
- Custom hook useAuth

✅ **5. Context API** (3 puntos)
- AuthContext para autenticación global
- Disponible en toda la aplicación
- Manejo de login/logout
- Persistencia con localStorage

## 📝 Notas de Código

Todo el código está comentado de forma natural para facilitar el aprendizaje:
- Explicaciones de por qué se hace algo
- Notas sobre hooks y su propósito
- Comentarios sobre el flujo de datos
- Tips sobre buenas prácticas

## 🔧 Scripts Disponibles

```bash
npm run dev      # Modo desarrollo
npm run build    # Compilar para producción
npm run preview  # Previsualizar compilación
```

## 🌐 Rutas de la Aplicación

**Públicas:**
- `/` - Home con listado de productos
- `/login` - Inicio de sesión
- `/registro` - Registro de usuario
- `/publicacion/:id` - Detalle de producto

**Privadas (requieren login):**
- `/perfil` - Perfil del usuario
- `/crear-publicacion` - Crear nueva publicación
- `/mis-publicaciones` - Gestionar mis productos
- `/favoritos` - Productos guardados

## 🎨 Características Principales

- ✅ Autenticación con JWT
- ✅ CRUD de publicaciones
- ✅ Sistema de favoritos
- ✅ Filtros de búsqueda
- ✅ Responsive design
- ✅ Notificaciones toast
- ✅ Imágenes en carrusel
- ✅ Validación de formularios

## 🔐 Seguridad

- Tokens JWT en localStorage
- Rutas privadas protegidas
- Interceptores de Axios
- Manejo de errores 401

## 📱 Responsive

Optimizado para:
- 📱 Móviles (xs, sm)
- 💻 Tablets (md)
- 🖥️ Desktop (lg, xl)

## 🤝 Contribución

Este código es parte del Hito 2 del proyecto Marketplace para Desafío Latam.

---

**Desarrollado con ❤️ y React**
