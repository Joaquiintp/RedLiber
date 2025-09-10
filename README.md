# Sitio Web - Asociación Civil Duarte y Quirós

Sitio web oficial de la Asociación Civil Duarte y Quirós, creado para egresados del Colegio Nacional de Monserrat, con una nueva sección dedicada a la **Tarjeta de Beneficios Monserratenses**.

## Características Principales

### 🏛️ Institucional
- Información sobre la misión, visión y valores de la asociación
- Historia y legado del Colegio Nacional de Monserrat
- Sección de noticias y eventos

### 💳 Tarjeta de Beneficios
- **Nueva funcionalidad principal**: Página dedicada a la tarjeta de beneficios
- Categorías organizadas de descuentos y prestaciones:
  - **Comercios y Servicios**: Descuentos en tiendas locales, automotriz, hogar
  - **Prestaciones Profesionales**: Servicios jurídicos, consultoría, arquitectura, contabilidad
  - **Educación**: Cursos, capacitaciones, material educativo
  - **Salud y Bienestar**: Servicios médicos, farmacias, deportes
  - **Turismo y Recreación**: Alojamiento, gastronomía, entretenimiento

### 🎨 Diseño
- Diseño responsive y moderno
- Siguiendo los lineamientos visuales del sitio original (monserratenses.org.ar)
- Experiencia de usuario optimizada para navegación fluida
- Interfaz intuitiva con navegación por pestañas

### ⚡ Tecnología
- **Framework**: Vite (vanilla JavaScript)
- **Estilos**: CSS moderno con variables CSS
- **Funcionalidades**: JavaScript vanilla para interactividad
- **Responsive**: Mobile-first design

## Estructura del Proyecto

```
/
├── public/                 # Archivos estáticos
├── src/
│   ├── main.js            # JavaScript principal con funcionalidades interactivas
│   └── style.css          # Estilos CSS con diseño responsive
├── index.html             # HTML principal con estructura completa
├── package.json           # Dependencias del proyecto
└── README.md              # Este archivo
```

## Instalación y Desarrollo

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone [url-del-repositorio]

# Navegar al directorio
cd Monse

# Instalar dependencias
npm install
```

### Desarrollo
```bash
# Iniciar servidor de desarrollo
npm run dev

# El sitio estará disponible en http://localhost:5173
```

### Construcción para Producción
```bash
# Generar build de producción
npm run build

# Previsualizar build de producción
npm run preview
```

## Funcionalidades Implementadas

### Navegación
- ✅ Menú de navegación fijo con scroll suave
- ✅ Navegación responsive para móviles
- ✅ Indicador de sección activa

### Tarjeta de Beneficios
- ✅ Diseño visual de tarjeta de membresía
- ✅ Sistema de pestañas para categorías de beneficios
- ✅ Animaciones suaves entre categorías
- ✅ Información detallada de descuentos y prestaciones
- ✅ Sección "Cómo obtener la tarjeta" con pasos claros

### Interactividad
- ✅ Formulario de contacto funcional con validación
- ✅ Sistema de notificaciones para feedback de usuario
- ✅ Efectos de hover y animaciones
- ✅ Scroll suave entre secciones

### Responsive Design
- ✅ Adaptación completa para dispositivos móviles
- ✅ Menú hamburguesa para navegación móvil
- ✅ Grid layouts adaptables
- ✅ Tipografía y espaciado optimizado

## Próximas Mejoras

### Funcionalidades Futuras
- [ ] Backend para manejo de formularios
- [ ] Sistema de login para asociados
- [ ] Base de datos de comercios adheridos
- [ ] Geolocalización de beneficios
- [ ] Notificaciones push para nuevos beneficios
- [ ] Integración con redes sociales

### Optimizaciones
- [ ] Implementar lazy loading para imágenes
- [ ] Optimización SEO avanzada
- [ ] PWA (Progressive Web App)
- [ ] Analytics y tracking
- [ ] Optimización de performance

## Estructura de Beneficios

### Categorías Principales
1. **Comercios y Servicios** (15-25% descuento)
2. **Prestaciones Profesionales** (10-20% descuento)
3. **Educación** (15-30% descuento)
4. **Salud y Bienestar** (10-25% descuento)
5. **Turismo y Recreación** (15-20% descuento)

### Proceso de Obtención
1. **Asociarse** - Completar formulario y mantener cuota al día
2. **Solicitar tarjeta** - Contactar para solicitud personalizada
3. **Disfrutar beneficios** - Presentar tarjeta en comercios adheridos

## Contacto y Soporte

Para consultas sobre la tarjeta de beneficios o el sitio web:
- **Email**: info@monserratenses.org.ar
- **Teléfono**: (0351) 123-4567

## Licencia

© 2025 Asociación Civil Duarte y Quirós. Todos los derechos reservados.

---

**Desarrollado con ❤️ para la comunidad de egresados del Colegio Nacional de Monserrat**
