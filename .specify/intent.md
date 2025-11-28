# Intent: Scientific Calculator Modernization

**Proyecto**: Scientific Calculator VB6 → .NET 10 + React  
**Fecha**: 2025-11-28  
**Metodología**: AURORA-IA™  
**Estado**: ✅ Definida

---

## 🎯 Intención de Negocio

> "Modernizar una calculadora científica legada de Visual Basic 6 a una arquitectura moderna 
> con backend .NET 10 para los cálculos matemáticos y frontend React para la interfaz de usuario,
> manteniendo toda la funcionalidad original y permitiendo extensibilidad futura."

---

## 📋 Objetivos Estratégicos

| ID | Objetivo | Prioridad | Medible |
|----|----------|-----------|---------|
| O1 | Preservar 100% de la funcionalidad matemática original | Alta | ✅ Tests de paridad |
| O2 | Separar lógica de cálculo (backend) de presentación (frontend) | Alta | ✅ Arquitectura |
| O3 | Exponer API REST para los cálculos | Alta | ✅ Endpoints |
| O4 | Crear UI moderna y responsive con React | Media | ✅ UI funcional |
| O5 | Facilitar mantenimiento y extensión futura | Media | ✅ Clean Architecture |

---

## 🔍 Análisis del Sistema Legado (VB6)

### Funcionalidades Identificadas

#### Operaciones Básicas
- ✅ Suma (+)
- ✅ Resta (-)
- ✅ Multiplicación (×)
- ✅ División (/)
- ✅ Porcentaje (%)

#### Operaciones Científicas
- ✅ Seno (Sin)
- ✅ Coseno (Cos)
- ✅ Tangente (Tan)
- ✅ Logaritmo Natural (Ln)
- ✅ Exponenciación (Exp / ^)
- ✅ Raíz Cuadrada (Sqrt)
- ✅ Factorial (n!)
- ✅ Recíproco (1/n)
- ✅ Módulo (Mod)

#### Funcionalidades de UI
- ✅ Display numérico con alineación derecha
- ✅ Punto decimal (con control de duplicados)
- ✅ Borrar último carácter (C)
- ✅ Limpiar todo (CE)
- ✅ Modos: Estándar y Científico
- ✅ Soporte de teclado (KeyPreview)

---

## 🏗️ Arquitectura Objetivo

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + TypeScript)             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   Display   │  │   Keypad    │  │   Mode Selector     │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/REST
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                Backend (.NET 10 Minimal API)                 │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Calculator API Controller               │    │
│  └─────────────────────────────────────────────────────┘    │
│                              │                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │           Calculator Service (Domain Logic)          │    │
│  ├──────────────┬──────────────┬───────────────────────┤    │
│  │ Basic Ops    │ Scientific   │ Trigonometric         │    │
│  └──────────────┴──────────────┴───────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Entregables Esperados

1. **Backend API** (.NET 10)
   - `ScientificCalculator.Api` - Minimal API
   - `ScientificCalculator.Core` - Lógica de dominio
   - `ScientificCalculator.Tests` - Tests unitarios y de integración

2. **Frontend** (React + TypeScript)
   - `calculator-ui` - Aplicación React
   - Componentes: Display, Keypad, ModeSelector

3. **Contratos** (Gherkin)
   - `BasicOperations.feature`
   - `ScientificOperations.feature`
   - `TrigonometricOperations.feature`
   - `UserInterface.feature`

4. **Documentación AURORA-IA**
   - `intent.md` ← Este archivo
   - `spec.md` - Especificación viva
   - `plan.md` - Plan técnico
   - `ADRs/` - Decisiones de arquitectura

---

## ✅ Criterios de Éxito

| Criterio | Métrica | Umbral |
|----------|---------|--------|
| Paridad funcional | Tests Gherkin verdes | 100% |
| Cobertura de código | Unit tests | > 80% |
| Performance API | Latencia p95 | < 100ms |
| Usabilidad | Lighthouse score | > 90 |

---

## 🔗 Trazabilidad AURORA-IA

```
intent.md (este archivo)
    └── spec.md (especificación viva)
        └── plan.md (diseño técnico)
            └── *.feature (contratos Gherkin)
                └── Código (implementación)
                    └── Tests (verificación)
```

---

**Siguiente paso**: Crear `spec.md` con la especificación viva detallada.
