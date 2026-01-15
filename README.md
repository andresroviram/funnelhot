# Funnelhot - Módulo de Gestión de Asistentes IA

Una aplicación web moderna para gestionar asistentes de inteligencia artificial, desarrollada como parte de una prueba técnica. Permite crear, editar, entrenar y probar asistentes de IA para automatizar interacciones con leads.

## 🚀 Características Implementadas

### Funcionalidades Principales
- ✅ **Listado de asistentes** con tarjetas informativas
- ✅ **Modal de creación/edición de 2 pasos**
- ✅ **Página de entrenamiento** con chat simulado
- ✅ **Funcionalidad CRUD completa** con optimistic updates
- ✅ **Estados de carga y error** bien manejados
- ✅ **Diseño responsive** para móvil y desktop
- ✅ **Validaciones en tiempo real** con React Hook Form y Zod

### Tecnologías Utilizadas
- **Next.js 16** con App Router
- **TypeScript** para tipado estático
- **Tailwind CSS** para estilos
- **Zustand** para gestión de estado global
- **TanStack Query (React Query)** para operaciones asíncronas
- **React Hook Form** con validaciones Zod
- **Lucide React** para iconografía
- **React Hot Toast** para notificaciones

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js 18+
- npm, yarn, pnpm o bun

### Instalación
```bash
# Clonar el repositorio
git clone <repository-url>
cd funnelhot

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Abrir en el navegador
open http://localhost:3000
```

### Scripts Disponibles
```bash
npm run dev      # Servidor de desarrollo
npm run build    # Construir para producción
npm run start    # Ejecutar build de producción
npm run lint     # Ejecutar ESLint
```

## 🏗️ Arquitectura y Decisiones Técnicas

### Estructura del Proyecto
```
├── app/                         # App Router de Next.js
│   ├── assistant/[id]/          # Página de entrenamiento
│   ├── globals.css              # Estilos globales
│   ├── layout.tsx               # Layout principal
│   └── page.tsx                 # Página principal
├── components/
│   ├── modals/                  # Componentes de modales
│   └── providers/               # Providers de contexto
├── lib/
│   ├── hooks/                   # Custom hooks React Query
│   ├── services/                # Servicios mock para API
│   ├── stores/                  # Zustand stores
│   ├── types.ts                 # Definiciones de tipos
│   └── validations/             # Esquemas de validación Zod
```

### Gestión de Estado

#### Zustand Store
- **Estado local de la aplicación**: Lista de asistentes, modal state, chat messages
- **Acciones sincronizadas**: Manipulación directa del estado
- **Beneficios**: Simplicidad, sin boilerplate, TypeScript nativo

#### React Query
- **Operaciones asíncronas**: Fetching, caching, sincronización
- **Optimistic Updates**: UX mejorada con actualizaciones inmediatas
- **Error Handling**: Manejo centralizado de errores
- **Background Refetching**: Datos siempre actualizados

### Servicios Mock
Implementé servicios simulados que:
- ✅ Simulan delays realistas (100-500ms)
- ✅ Incluyen manejo de errores aleatorios (10% probabilidad)
- ✅ Datos iniciales de ejemplo
- ✅ Operaciones CRUD completas

### Validaciones
- **Zod schemas** para validación robusta
- **React Hook Form** para UX optimizada
- **Validación en tiempo real** con feedback inmediato
- **Validaciones custom** (suma de porcentajes = 100%)

## 🎨 Diseño y UX

### Principios de Diseño
- **Diseño limpio y profesional** con Tailwind CSS
- **Jerarquía visual clara** con tipografía y espaciados apropiados
- **Paleta de colores consistente** (azules principales, grises neutros)
- **Estados interactivos** con hover, focus y animaciones sutiles
- **Iconografía coherente** con Lucide React

### Responsive Design
- **Mobile-first approach**
- **Grid layouts adaptativos**
- **Navegación optimizada para móvil**
- **Componentes que escalan correctamente**

### Estados de la Aplicación
- **Loading states** con skeletons y spinners
- **Empty states** con ilustraciones y CTAs
- **Error states** con opciones de retry
- **Success feedback** con toasts

## 🔧 Funcionalidades Detalladas

### Modal de Creación/Edición (2 Pasos)
**Paso 1 - Datos Básicos:**
- Validación de nombre (mín. 3 caracteres)
- Selección de idioma (Español, Inglés, Portugués)
- Selección de tono (Formal, Casual, Profesional, Amigable)

**Paso 2 - Configuración de Respuestas:**
- Sliders para porcentajes de respuestas (Cortas, Medianas, Largas)
- Validación de suma = 100%
- Checkbox para habilitar audio
- Ajuste automático inteligente de porcentajes

### Página de Entrenamiento
**Sección de Entrenamiento:**
- Editor de reglas/instrucciones
- Guardado con feedback visual
- Persistencia en el store

**Chat Simulado:**
- Interfaz de chat realista
- Respuestas del asistente con delay (1-2s)
- Indicador de "escribiendo..."
- Función de reiniciar conversación

### Operaciones CRUD
- **Create**: Modal de 2 pasos con validación
- **Read**: Listado con loading states
- **Update**: Edición inline y entrenamiento
- **Delete**: Confirmación con modal de advertencia

## 🚧 Limitaciones y Decisiones

### Persistencia de Datos
- **Decisión**: Datos en memoria (no persisten entre recargas)
- **Razón**: Enfoque en demostrar arquitectura y UX, no backend
- **Beneficio**: Evaluación pura de habilidades frontend

### Simulación de API
- **Decisión**: Servicios mock con delays realistas
- **Beneficio**: Demuestra manejo de estados async y loading
- **Implementación**: React Query con optimistic updates

### Características Priorizadas
✅ **Implementadas:**
- Funcionalidad CRUD completa
- Modal de 2 pasos con validaciones
- Chat simulado funcional
- Diseño responsive profesional
- Optimistic updates
- Error handling robusto

## 📱 Uso de la Aplicación

### Flujo Principal
1. **Página inicial**: Ver listado de asistentes existentes
2. **Crear asistente**: Click en "Crear Asistente" → Modal de 2 pasos
3. **Entrenar**: Click en ícono de chat → Página de entrenamiento
4. **Probar**: Usar chat simulado para verificar respuestas
5. **Gestionar**: Editar o eliminar asistentes según necesidad

### Casos de Uso
- **Usuario nuevo**: Estado vacío con CTA para crear primer asistente
- **Gestión diaria**: CRUD de asistentes con feedback inmediato
- **Entrenamiento**: Configurar reglas y probar respuestas
- **Experimentación**: Chat simulado para validar comportamiento

## ⏱️ Tiempo de Desarrollo

**Estimado: ~8-10 horas**
- Configuración inicial y arquitectura: 1h
- Implementación de stores y servicios: 2h
- Componentes principales y modal: 3h
- Página de entrenamiento y chat: 2h
- Diseño, estilos y responsive: 2h
- Testing, refinamiento y documentación: 1h

## 🎯 Próximos Pasos (No implementados por limitaciones de tiempo)

- **Persistencia real**: Integración con API backend
- **Autenticación**: Sistema de usuarios
- **Analytics**: Métricas de uso de asistentes
- **Exportación**: Export/import de configuraciones
- **Temas**: Dark/light mode
- **Testing**: Unit tests y E2E

## 💡 Notas Técnicas

### Patrones Utilizados
- **Custom Hooks** para lógica reutilizable
- **Compound Components** para modales complejos
- **Render Props** con React Hook Form Controller
- **State Machines** implícitos para flujos de modal

### Performance
- **Optimistic Updates** para UX instantánea
- **Query Invalidation** estratégica
- **Lazy Loading** de componentes pesados
- **Debouncing** en inputs cuando necesario

### Accesibilidad
- **ARIA labels** en elementos interactivos
- **Keyboard navigation** en modales
- **Focus management** apropiado
- **Color contrast** cumple estándares

---

**Desarrollado con ❤️ para Funnelhot**

*Esta aplicación demuestra conocimientos avanzados en React, Next.js, TypeScript, y arquitectura frontend moderna, siguiendo las mejores prácticas de la industria.*
