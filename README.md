# Funnelhot - Módulo de Gestión de Asistentes IA

Una aplicación web moderna para gestionar asistentes de inteligencia artificial, desarrollada como parte de una prueba técnica. Permite crear, editar, entrenar y probar asistentes de IA para automatizar interacciones con leads.

## 🚀 Características Implementadas

### Funcionalidades Principales
- ✅ **Listado de asistentes** con tarjetas informativas
- ✅ **Modal interceptor** con Parallel Routes para mejor UX
- ✅ **Modal de creación/edición de 2 pasos** con validación avanzada
- ✅ **Página de entrenamiento** con chat simulado realista
- ✅ **Funcionalidad CRUD completa** con optimistic updates
- ✅ **Cliente API robusto** con interceptors y manejo de errores
- ✅ **Arquitectura modular** por dominio con barrel pattern
- ✅ **Estados de carga y error** bien manejados
- ✅ **Diseño responsive** para móvil y desktop
- ✅ **Validaciones en tiempo real** con React Hook Form y Zod

### Tecnologías Utilizadas
- **Next.js 16** con App Router y Parallel Routes
- **TypeScript** para tipado estático robusto
- **Tailwind CSS** para estilos utility-first
- **Zustand** para gestión de estado global
- **TanStack Query v5** para operaciones asíncronas y cache
- **React Hook Form** con validaciones Zod
- **Axios** como cliente HTTP con interceptors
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
├── app/                              # App Router de Next.js
│   ├── @modal/                       # Parallel Routes para modales
│   │   ├── (.)assistant/
│   │   │   ├── edit/[id]/           # Modal de edición interceptado
│   │   │   └── new/                 # Modal de creación interceptado
│   │   └── default.tsx              # Default modal component
│   ├── assistant/
│   │   ├── [id]/                    # Página de detalles/entrenamiento
│   │   ├── edit/[id]/               # Página de edición
│   │   └── new/                     # Página de creación
│   ├── layout.tsx                   # Layout principal
│   └── page.tsx                     # Página principal
├── src/                             # Código fuente principal
│   ├── components/                  # Componentes reutilizables
│   │   ├── cards/                   # Componentes tipo tarjeta
│   │   ├── modals/                  # Componentes de modales
│   │   ├── sections/                # Componentes de sección
│   │   ├── skeletons/               # Estados de carga
│   │   ├── ui/                      # Componentes UI básicos
│   │   └── index.ts                 # Barrel exports
│   ├── core/                        # Funcionalidades core
│   │   ├── api/                     # Cliente HTTP y configuración
│   │   ├── error/                   # Manejo de errores
│   │   ├── providers/               # Providers globales
│   │   └── styles/                  # Estilos globales
│   └── modules/                     # Módulos de dominio
│       └── assistants/              # Módulo de asistentes
│           ├── components/          # Componentes específicos del dominio
│           │   └── forms/           # Formularios de asistentes
│           ├── hooks/               # Custom hooks para asistentes
│           ├── services/            # Servicios API del dominio
│           ├── store/               # Estado del dominio (Zustand)
│           ├── types/               # Tipos TypeScript
│           └── validations/         # Esquemas de validación (Zod)
├── types/                           # Tipos globales
└── public/                          # Assets estáticos
```

### Arquitectura Modular por Dominio

#### **Separación de Responsabilidades**
- **`src/components/`**: Componentes reutilizables UI agnósticos del dominio
- **`src/core/`**: Funcionalidades transversales (API, errores, providers)
- **`src/modules/`**: Lógica específica del dominio organizada por contexto

#### **Módulo de Asistentes**
Cada módulo contiene toda su lógica de dominio:
- **`components/`**: Formularios y componentes específicos de asistentes
- **`hooks/`**: Custom hooks con React Query para operaciones asíncronas
- **`services/`**: Capa de servicios API con funciones puras
- **`store/`**: Estado global del dominio con Zustand
- **`types/`**: Definiciones TypeScript específicas
- **`validations/`**: Esquemas Zod para validaciones

### Patrones Arquitectónicos Implementados

#### **1. Barrel Pattern**
```typescript
// src/components/index.ts
export * from './cards';
export * from './forms';
export * from './modals';
// ... más exports organizados
```

#### **2. Factory Pattern (API Client)**
```typescript
// src/core/api/apiclient.ts
export const createApiClient = (baseURL?: string) => {
    // Configuración y métodos HTTP
    return { get, post, put, delete, ... };
};
```

#### **3. Service Layer Pattern**
```typescript
// src/modules/assistants/services/
export const getAssistants = async (): Promise<Assistant[]> => { ... };
export const createAssistant = async (dto: CreateAssistantDto): Promise<Assistant> => { ... };
```

#### **4. Custom Hooks Pattern**
```typescript
// src/modules/assistants/hooks/
export function useAssistants() { /* React Query + Zustand */ }
export function useCreateAssistant() { /* Mutation con optimistic updates */ }
```

### Gestión de Estado

#### **Arquitectura Híbrida**
- **Zustand**: Estado global del dominio (asistentes, UI state)
- **React Query v5**: Cache de servidor, sincronización, optimistic updates
- **React Hook Form**: Estado local de formularios con validaciones

#### **Zustand Store Modular**
```typescript
// src/modules/assistants/store/assistant-store.ts
interface AssistantStore {
    assistants: Assistant[];
    selectedAssistant: Assistant | null;
    actions: {
        setAssistants: (assistants: Assistant[]) => void;
        addAssistant: (assistant: Assistant) => void;
        updateAssistant: (assistant: Assistant) => void;
        removeAssistant: (id: string) => void;
    }
}
```

#### **React Query Integration**
- **Optimistic Updates**: UX mejorada con actualizaciones inmediatas
- **Error Handling**: Manejo centralizado con rollback automático
- **Background Refetching**: Datos siempre sincronizados
- **Query Invalidation**: Invalidación estratégica post-mutaciones

#### **Servicios API Modernos**
```typescript
// Funciones puras para operaciones CRUD
export const getAssistants = async (): Promise<Assistant[]> => { ... };
export const createAssistant = async (dto: CreateAssistantDto): Promise<Assistant> => { ... };
export const updateAssistant = async (dto: UpdateAssistantDto): Promise<Assistant> => { ... };
```

### Cliente HTTP Avanzado

#### **ApiClient con Factory Pattern**
```typescript
// src/core/api/apiclient.ts
export const createApiClient = (baseURL?: string) => {
    // Configuración axios con interceptors
    // Manejo de errores automático
    // Retry logic inteligente
    // Tipos TypeScript completos
};
```

#### **Características del Cliente**
- **Interceptors**: Request/response para auth y error handling
- **Error Handling**: Manejo específico por código HTTP (401, 404, 500)
- **Timeout Configuration**: 10s con retry automático
- **TypeScript**: Tipado completo con interfaces personalizadas

### Servicios y API

#### **Servicios Modernos con Funciones Puras**
```typescript
// Antes (clase tradicional)
class AssistantService {
    async getAssistants() { ... }
}

// Después (funciones modernas)
export const getAssistants = async (): Promise<Assistant[]> => { ... };
export const createAssistant = async (dto: CreateAssistantDto): Promise<Assistant> => { ... };
```

#### **Beneficios de la Aproximación Funcional**
- ✅ **Tree-shaking perfecto**: Solo importas las funciones que usas
- ✅ **Testing simplificado**: Cada función es testeable independientemente
- ✅ **Composición flexible**: Combinar funciones fácilmente
- ✅ **Bundle optimization**: Mejor optimización del código

#### **Simulación Realista (Mock Services)**
- **Delays variables** (100-2000ms) para simular red real
- **Error simulation** (10% probabilidad) para testing robusto
- **Datos de ejemplo** consistentes y realistas
- **Operaciones CRUD** completas con persistencia en memoria

### Validaciones y Formularios

#### **React Hook Form + Zod Integration**
```typescript
// src/modules/assistants/validations/assistant-schema.ts
export const assistantBasicSchema = z.object({
    name: z.string().min(3, "Mínimo 3 caracteres"),
    language: z.enum(["Español", "Inglés", "Portugués"]),
    tone: z.enum(["Formal", "Casual", "Profesional", "Amigable"]),
});
```

#### **Características Avanzadas**
- **Validación en tiempo real** con feedback visual inmediato
- **Validaciones custom** (suma de porcentajes = 100%)
- **Multi-step forms** con estado persistente entre pasos
- **Error handling** granular por campo
- **Optimistic validation** para mejor UX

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

## 💡 Notas Técnicas Avanzadas

### Patrones de Diseño Implementados
- **Barrel Pattern**: Exports centralizados con `src/components/index.ts`
- **Factory Pattern**: `createApiClient()` para configuración flexible
- **Service Layer**: Separación clara entre UI y lógica de negocio
- **Custom Hooks**: Encapsulación de lógica compleja reutilizable
- **Domain-Driven Design**: Módulos organizados por contexto de negocio

### Arquitectura de Módulos
```typescript
// Cada módulo es auto-contenido
src/modules/assistants/
├── components/     # UI específica del dominio
├── hooks/         # Custom hooks del dominio
├── services/      # Capa de servicios API
├── store/         # Estado del dominio
├── types/         # Tipos específicos
└── validations/   # Reglas de validación
```

### Performance Optimizations
- **Optimistic Updates** para UX instantánea sin esperas
- **Strategic Query Invalidation** para sincronización eficiente
- **Barrel Exports** con tree-shaking para bundles menores
- **Function-based Services** para mejor eliminación de código muerto
- **Lazy Loading** implícito con App Router de Next.js

### Modern React Patterns
- **Server Components** donde aplicable con App Router
- **Parallel Routes** para modales interceptados sin layout shifts
- **Error Boundaries** implícitos con Next.js error handling
- **Suspense Integration** con React Query para loading states

### TypeScript Avanzado
- **Interface Segregation**: Tipos específicos por dominio
- **Generic Constraints**: `ApiResponse<T>` para tipado de respuestas
- **Discriminated Unions**: Estados de error bien tipados
- **Template Literal Types**: Query keys tipados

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
