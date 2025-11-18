# Repositorio Institucional
## E.T Prof. Jose Ricardo Guillen Suárez

Sistema web completo para la gestión del Repositorio Institucional desarrollado en HTML, CSS y JavaScript.

## 🚀 Características

### Funcionalidades Principales
- ✅ **Página Principal**: Landing page institucional con información y estadísticas
- ✅ **Catálogo de Documentos**: Visualización de documentos con filtros y búsqueda
- ✅ **Búsqueda Avanzada**: Sistema de búsqueda con múltiples criterios
- ✅ **Panel de Administración**: Gestión completa de documentos (CRUD)
- ✅ **Sistema de Autenticación**: Login para administradores
- ✅ **Diseño Responsive**: Adaptable a todos los dispositivos
- ✅ **Almacenamiento Local**: Persistencia de datos con localStorage

### Categorías de Documentos
- 📖 Tesis de Grado
- 💡 Proyectos
- 🔍 Investigaciones
- 📋 Manuales
- 📰 Artículos
- 📁 Otros Documentos

## 📁 Estructura del Proyecto

```
/vercel/sandbox/
├── index.html              # Página principal
├── repositorio.html        # Catálogo de documentos
├── busqueda.html          # Búsqueda avanzada
├── login.html             # Página de login
├── admin.html             # Panel de administración
├── css/
│   └── styles.css         # Estilos principales
├── js/
│   ├── main.js            # Funciones compartidas
│   ├── auth.js            # Sistema de autenticación
│   ├── admin.js           # Funcionalidad administrativa
│   ├── repository.js      # Gestión del repositorio
│   └── search.js          # Búsqueda avanzada
└── README.md              # Este archivo
```

## 🎨 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con Flexbox y Grid
- **JavaScript (Vanilla)**: Funcionalidad sin frameworks
- **LocalStorage**: Persistencia de datos en el navegador

## 🔧 Instalación y Uso

### Opción 1: Servidor Python (Recomendado)
```bash
cd /vercel/sandbox
python3 -m http.server 8000
```
Luego abre tu navegador en: `http://localhost:8000`

### Opción 2: Servidor Node.js
```bash
cd /vercel/sandbox
npx http-server -p 8000
```

### Opción 3: Abrir directamente
Simplemente abre el archivo `index.html` en tu navegador web.

## 👤 Credenciales de Acceso

Para acceder al panel de administración:
- **Usuario**: `admin`
- **Contraseña**: `admin123`

## 📖 Guía de Uso

### Para Usuarios (Consulta)

1. **Página Principal**: Visualiza estadísticas y documentos recientes
2. **Repositorio**: Explora el catálogo completo con filtros por categoría
3. **Búsqueda Avanzada**: Utiliza múltiples criterios para encontrar documentos específicos
4. **Ver Detalles**: Haz clic en cualquier documento para ver su información completa

### Para Administradores

1. **Iniciar Sesión**: 
   - Haz clic en "Administrar" en el menú
   - Ingresa las credenciales
   - Serás redirigido al panel de administración

2. **Agregar Documentos**:
   - Completa el formulario con la información del documento
   - Todos los campos marcados con * son obligatorios
   - Haz clic en "Agregar Documento"

3. **Gestionar Documentos**:
   - Ve a la pestaña "Gestionar Documentos"
   - Visualiza todos los documentos en formato tabla
   - Usa los botones para Ver, Editar o Eliminar documentos
   - Utiliza el filtro para buscar documentos específicos

4. **Ver Estadísticas**:
   - Accede a la pestaña "Estadísticas"
   - Visualiza el total de documentos por categoría
   - Revisa los documentos más recientes

## 🎯 Funcionalidades Detalladas

### Sistema de Búsqueda
- **Búsqueda Rápida**: En la página del repositorio
- **Búsqueda Avanzada**: Con filtros por:
  - Título
  - Autor
  - Categoría
  - Rango de fechas
  - Palabras clave
  - Contenido en descripción

### Sistema de Filtros
- Filtrado por categoría
- Ordenamiento por:
  - Más recientes
  - Más antiguos
  - Título (A-Z / Z-A)
  - Autor

### Paginación
- 10 documentos por página
- Navegación entre páginas
- Contador de resultados

### Notificaciones
- Confirmación de acciones exitosas
- Alertas de errores
- Mensajes informativos

## 🎨 Diseño y Estilo

### Paleta de Colores
- **Primario**: Azul (#2563eb)
- **Secundario**: Púrpura (#7c3aed)
- **Éxito**: Verde (#10b981)
- **Peligro**: Rojo (#ef4444)
- **Advertencia**: Naranja (#f59e0b)

### Características de Diseño
- Gradientes modernos
- Sombras suaves
- Transiciones fluidas
- Tarjetas con efecto hover
- Iconos emoji para mejor UX

## 📱 Responsive Design

El sistema es completamente responsive y se adapta a:
- 📱 Móviles (< 480px)
- 📱 Tablets (480px - 768px)
- 💻 Laptops (768px - 1200px)
- 🖥️ Desktops (> 1200px)

### Características Móviles
- Menú hamburguesa
- Filtros colapsables
- Tablas adaptativas
- Formularios optimizados

## 💾 Almacenamiento de Datos

Los datos se almacenan en el navegador usando `localStorage`:
- **documents**: Array de todos los documentos
- **isAuthenticated**: Estado de autenticación
- **currentUser**: Información del usuario actual

### Estructura de un Documento
```javascript
{
  id: "timestamp",
  title: "Título del documento",
  author: "Nombre del autor",
  category: "tesis|proyectos|investigacion|manuales|articulos|otros",
  date: "YYYY-MM-DD",
  pages: 100,
  keywords: "palabra1, palabra2, palabra3",
  description: "Descripción completa del documento",
  url: "https://ejemplo.com/documento.pdf",
  createdAt: "ISO timestamp"
}
```

## 🔒 Seguridad

- Sistema de autenticación básico
- Protección de rutas administrativas
- Validación de formularios
- Sanitización de entradas

**Nota**: Este es un sistema de demostración. Para producción, se recomienda:
- Implementar autenticación backend
- Usar base de datos real
- Añadir encriptación de contraseñas
- Implementar tokens JWT
- Añadir validación del lado del servidor

## 🚀 Datos de Ejemplo

El sistema incluye 3 documentos de ejemplo:
1. Sistema de Gestión Académica (Tesis)
2. Implementación de Energías Renovables (Proyecto)
3. Análisis del Impacto de la Tecnología (Investigación)

Estos se cargan automáticamente la primera vez que se accede al sistema.

## 🛠️ Personalización

### Cambiar Colores
Edita las variables CSS en `css/styles.css`:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #7c3aed;
    /* ... más variables */
}
```

### Agregar Categorías
1. Edita los archivos HTML para agregar opciones en los `<select>`
2. Actualiza la función `getCategoryName()` en `js/main.js`
3. Añade los iconos correspondientes

### Modificar Credenciales
Edita la función `login()` en `js/auth.js`:
```javascript
if (username === 'tu_usuario' && password === 'tu_contraseña') {
    // ...
}
```

## 📊 Estadísticas del Sistema

El sistema muestra automáticamente:
- Total de documentos
- Documentos por categoría
- Documentos recientes
- Proyectos, tesis e investigaciones

## 🐛 Solución de Problemas

### Los datos no se guardan
- Verifica que el navegador permita localStorage
- Revisa la consola del navegador para errores
- Asegúrate de que el navegador no esté en modo incógnito

### El login no funciona
- Verifica las credenciales: `admin` / `admin123`
- Limpia el localStorage: `localStorage.clear()`
- Recarga la página

### Las pestañas no cambian
- Verifica que JavaScript esté habilitado
- Revisa la consola del navegador
- Recarga la página con Ctrl+F5

## 📝 Licencia

Este proyecto es de código abierto y está disponible para uso educativo e institucional.

## 👨‍💻 Desarrollo

Desarrollado para la E.T Prof. Jose Ricardo Guillen Suárez como sistema de gestión de repositorio institucional.

### Versión
1.0.0 - Noviembre 2025

## 📞 Soporte

Para más información sobre el repositorio, contacta con la administración de la institución.

---

**¡Gracias por usar el Sistema de Repositorio Institucional!** 🎓📚
