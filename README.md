# Technical Test – Employability Assessment  
**Stack:** TypeScript + Next.js 15  
**API:** Rick and Morty (https://rickandmortyapi.com)  
---

# Documentation of Corrections and Improvements

## Main Problems Found

### 1. Critical Errors
- **Invalid folder name**: `src/app/home)` contained a parenthesis that broke Next.js regex
- **Incorrect API consumption**: Attempted to use `data` directly instead of `data.results`
- **Unparsed API service**: `getCharacters()` returned `response` instead of parsed JSON

### 2. TypeScript Typing Issues
- Excessive use of `any` in states and variables
- Functions without parameter and return types (`helpers.ts`)
- Props without defined interfaces (`CharacterCard.tsx`)
- Error catches typed as `any`
- TypeScript configuration with `strict: false` and `noImplicitAny: false`

### 3. Logic Problems
- Incorrect data structure: entire API object was assigned instead of `results` array
- Use of non-existent API fields (e.g., `char.description`)
- Duplicate image rendering
- Use of `index` as key instead of unique IDs

### 4. Architecture Problems
- Duplicate components in `src/components/` and `src/app/components/`
- Components created but not used
- Duplicate code in dashboard (inline stats cards and filters)
- Lack of separation between logic and presentation
- Mixed inline styles with styled-components and CSS

---

## Technical Decisions Made

### 1. TypeScript Typing
**Decision**: Create centralized types and eliminate all `any`

**Implementation**:
- Creation of `src/types/character.ts` with `Character` and `ApiResponse` interfaces
- Complete typing of `api.ts` service with `Promise<ApiResponse>`
- Component state typing with specific types
- Error handling with `instanceof Error` instead of `any`

**Justification**: Strict typing prevents errors during development and improves code maintainability.

### 2. Component Architecture
**Decision**: Centralize components in `src/components/` and reuse

**Implementation**:
- Movement of all components to `src/components/`
- Removal of unused components
- Refactoring of StatsCard and FiltersPanel for reuse
- Creation of a reusable Card component for both pages

**Justification**: Follows Next.js 13+ (App Router) best practices and facilitates maintenance.

### 3. Style Separation
**Decision**: Use CSS Modules instead of styled-components or inline styles

**Implementation**:
- Creation of `.module.css` files for each component
- Conversion from styled-components to CSS Modules
- Removal of unnecessary dependencies
- Inline styles only for dynamic values (e.g., `marginBottom`)

**Justification**: CSS Modules is Next.js's native solution, improves performance and maintains local style scope.

### 4. API Consumption
**Decision**: Centralize all API logic in `src/services/api.ts`

**Implementation**:
- Service with async function returning parsed data
- Consistent error handling
- Use of service on all pages
- Removal of direct fetch in components

**Justification**: Separation of concerns and code reuse.

### 5. Navigation and Layout
**Decision**: Implement fixed Sidebar with navigation between pages

**Implementation**:
- Sidebar with `position: fixed` to keep visible during scroll
- Use of Next.js `Link` for client-side navigation
- Active route detection with `usePathname`
- Responsive layout with flexbox

**Justification**: Improves UX and follows Next.js best practices for navigation.

### 6. Bootstrap Installation
**Decision**: Add Bootstrap to leverage already created components

**Implementation**:
- Bootstrap installation via npm
- Global import in `layout.tsx`
- Use of Bootstrap classes in StatsCard, FiltersPanel and dashboard

**Justification**: Components were already designed with Bootstrap, installing it avoids unnecessarily rewriting code.

---

## Specific Changes Made

### Corrected file structure:
```
src/
├── app/
│   ├── dashboard/page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Card.tsx & Card.module.css
│   ├── Sidebar.tsx & Sidebar.module.css
│   ├── StatsCard.tsx
│   └── FiltersPanel.tsx
├── services/
│   └── api.ts
└── types/
    └── character.ts
```

### Deleted files:
- `src/app/home)/` - invalid folder name
- `src/app/components/` - duplicate, moved to `src/components/`
- `src/utils/helpers.ts` - not used
- `src/components/CharacterCard.tsx` - did not meet requirements
- `src/components/DashboardHeader.tsx` - did not add value
- `src/app/login/` and `src/app/register/` - out of scope

---

## What I Would Improve with More Time

1. **Testing**
   - Implement unit tests with Jest
   - Integration tests for API consumption
   - E2E tests with Playwright

2. **Performance Optimizations**
   - Implement pagination in listing
   - Image lazy loading
   - Memoization of heavy components with React.memo
   - List virtualization with react-window

3. **Additional Features**
   - Character detail on individual page
   - Advanced search with multiple filters
   - Persistent favorites in localStorage
   - Dark/light mode

4. **UX Improvements**
   - Transition animations
   - Custom skeleton loaders
   - Toast notifications for errors
   - Optimized responsive design for mobile

5. **Advanced Configuration**
   - Configured ESLint and Prettier
   - Husky for pre-commit hooks
   - CI/CD with GitHub Actions
   - Storybook to document components

---

## Requirements Met

- Display list of characters  
- Render: Name, Image, Species, Status  
- Function without console errors  
- Compile correctly with TypeScript  
- Complete typing (no unnecessary `any`)  
- Loading and error state handling  
- Organized and maintainable architecture  
- Centralized API consumption  
- Separation of concerns  
- Functional navigation between pages  

---

## Process Reflection

This exercise demonstrated the importance of:

1. **Analysis before action**: Identify all problems before starting to fix
2. **Prioritization**: Fix critical errors first, then architecture, then details
3. **Justified decisions**: Every change has a technical reason behind it
4. **Maintain what works**: Don't rewrite from scratch, only improve what's necessary
5. **Clear documentation**: Explain the "why" of each decision

The project is now maintainable, scalable and follows Next.js and TypeScript best practices.

---
---
---

# Prueba Técnica – Evaluación de Empleabilidad  
**Stack:** TypeScript + Next.js 15  
**API:** Rick and Morty (https://rickandmortyapi.com)  

---

# Documentación de Correcciones y Mejoras Realizadas

## Principales Problemas Encontrados

### 1. Errores Críticos
- **Carpeta con nombre inválido**: `src/app/home)` contenía un paréntesis que rompía el regex de Next.js
- **Consumo incorrecto de API**: Se intentaba usar `data` directamente en lugar de `data.results`
- **Servicio API sin parsear**: `getCharacters()` retornaba `response` en lugar del JSON parseado

### 2. Problemas de Tipado TypeScript
- Uso excesivo de `any` en estados y variables
- Funciones sin tipos de parámetros y retorno (`helpers.ts`)
- Props sin interfaces definidas (`CharacterCard.tsx`)
- Catch de errores tipado como `any`
- Configuración de TypeScript con `strict: false` y `noImplicitAny: false`

### 3. Problemas de Lógica
- Estructura de datos incorrecta: se asignaba todo el objeto API en lugar del array `results`
- Uso de campos inexistentes de la API (ej: `char.description`)
- Renderizado duplicado de imágenes
- Uso de `index` como key en lugar de IDs únicos

### 4. Problemas de Arquitectura
- Componentes duplicados en `src/components/` y `src/app/components/`
- Componentes creados pero no utilizados
- Código duplicado en el dashboard (cards de estadísticas y filtros inline)
- Falta de separación entre lógica y presentación
- Estilos inline mezclados con styled-components y CSS

---

## Decisiones Técnicas Tomadas

### 1. Tipado TypeScript
**Decisión**: Crear tipos centralizados y eliminar todos los `any`

**Implementación**:
- Creación de `src/types/character.ts` con interfaces `Character` y `ApiResponse`
- Tipado completo del servicio `api.ts` con `Promise<ApiResponse>`
- Tipado de estados en componentes con tipos específicos
- Manejo de errores con `instanceof Error` en lugar de `any`

**Justificación**: El tipado estricto previene errores en tiempo de desarrollo y mejora la mantenibilidad del código.

### 2. Arquitectura de Componentes
**Decisión**: Centralizar componentes en `src/components/` y reutilizar

**Implementación**:
- Movimiento de todos los componentes a `src/components/`
- Eliminación de componentes no utilizados
- Refactorización de StatsCard y FiltersPanel para reutilización
- Creación de un componente Card reutilizable para ambas páginas

**Justificación**: Sigue las mejores prácticas de Next.js 13+ (App Router) y facilita el mantenimiento.

### 3. Separación de Estilos
**Decisión**: Usar CSS Modules en lugar de styled-components o estilos inline

**Implementación**:
- Creación de archivos `.module.css` para cada componente
- Conversión de styled-components a CSS Modules
- Eliminación de dependencias innecesarias
- Estilos inline solo para valores dinámicos (ej: `marginBottom`)

**Justificación**: CSS Modules es la solución nativa de Next.js, mejora el rendimiento y mantiene el scope local de estilos.

### 4. Consumo de API
**Decisión**: Centralizar toda la lógica de API en `src/services/api.ts`

**Implementación**:
- Servicio con función async que retorna datos parseados
- Manejo de errores consistente
- Uso del servicio en todas las páginas
- Eliminación de fetch directo en componentes

**Justificación**: Separación de responsabilidades y reutilización de código.

### 5. Navegación y Layout
**Decisión**: Implementar Sidebar fijo con navegación entre páginas

**Implementación**:
- Sidebar con `position: fixed` para mantenerlo visible durante scroll
- Uso de `Link` de Next.js para navegación client-side
- Detección de ruta activa con `usePathname`
- Layout responsive con flexbox

**Justificación**: Mejora la UX y sigue las mejores prácticas de Next.js para navegación.

### 6. Instalación de Bootstrap
**Decisión**: Agregar Bootstrap para aprovechar componentes ya creados

**Implementación**:
- Instalación de Bootstrap vía npm
- Import global en `layout.tsx`
- Uso de clases de Bootstrap en StatsCard, FiltersPanel y dashboard

**Justificación**: Los componentes ya estaban diseñados con Bootstrap, instalarlo evita reescribir código innecesariamente.

---

## Cambios Específicos Realizados

### Estructura de archivos corregida:
```
src/
├── app/
│   ├── dashboard/page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Card.tsx & Card.module.css
│   ├── Sidebar.tsx & Sidebar.module.css
│   ├── StatsCard.tsx
│   └── FiltersPanel.tsx
├── services/
│   └── api.ts
└── types/
    └── character.ts
```

### Archivos eliminados:
- `src/app/home)/` - carpeta con nombre inválido
- `src/app/components/` - duplicado, movido a `src/components/`
- `src/utils/helpers.ts` - no se utilizaba
- `src/components/CharacterCard.tsx` - no cumplía requisitos
- `src/components/DashboardHeader.tsx` - no aportaba valor
- `src/app/login/` y `src/app/register/` - fuera de alcance

---

## Qué Mejoraría con Más Tiempo

1. **Testing**
   - Implementar tests unitarios con Jest
   - Tests de integración para el consumo de API
   - Tests e2e con Playwright

2. **Optimizaciones de Rendimiento**
   - Implementar paginación en el listado
   - Lazy loading de imágenes
   - Memoización de componentes pesados con React.memo
   - Virtualización del listado con react-window

3. **Funcionalidades Adicionales**
   - Detalle de personaje en página individual
   - Búsqueda avanzada con múltiples filtros
   - Favoritos persistentes en localStorage
   - Modo oscuro/claro

4. **Mejoras de UX**
   - Animaciones de transición
   - Skeleton loaders personalizados
   - Notificaciones toast para errores
   - Responsive design optimizado para móviles

5. **Configuración Avanzada**
   - ESLint y Prettier configurados
   - Husky para pre-commit hooks
   - CI/CD con GitHub Actions
   - Storybook para documentar componentes

---

## Requisitos Cumplidos

- Mostrar lista de personajes  
- Renderizar: Nombre, Imagen, Especie, Estado  
- Funcionar sin errores de consola  
- Compilar correctamente con TypeScript  
- Tipado completo (sin `any` innecesarios)  
- Manejo de estados de carga y error  
- Arquitectura organizada y mantenible  
- Consumo centralizado de API  
- Separación de responsabilidades  
- Navegación funcional entre páginas  

---

## Reflexión del Proceso

Este ejercicio demostró la importancia de:

1. **Análisis antes de actuar**: Identificar todos los problemas antes de empezar a corregir
2. **Priorización**: Resolver primero errores críticos, luego arquitectura, después detalles
3. **Decisiones justificadas**: Cada cambio tiene una razón técnica detrás
4. **Mantener lo funcional**: No reescribir desde cero, solo mejorar lo necesario
5. **Documentación clara**: Explicar el "por qué" de cada decisión

El proyecto ahora es mantenible, escalable y sigue las mejores prácticas de Next.js y TypeScript.
