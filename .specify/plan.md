# Technical Plan: Scientific Calculator

**Created**: 2025-11-28  
**Status**: Draft  
**Metodología**: AURORA-IA™  
**Source**: `spec.md`, `intent.md`

---

## 📐 Architecture Overview

### High-Level Architecture

```
┌──────────────────────────────────────────────────────────────────────────┐
│                              CLIENT LAYER                                 │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │                    React + TypeScript + Vite                        │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐   │  │
│  │  │    Display   │  │    Keypad    │  │     Calculator Hook    │   │  │
│  │  │  Component   │  │  Component   │  │     (useCalculator)    │   │  │
│  │  └──────────────┘  └──────────────┘  └────────────────────────┘   │  │
│  │                              │                                      │  │
│  │                    ┌─────────▼─────────┐                           │  │
│  │                    │   API Service     │                           │  │
│  │                    │  (calculatorApi)  │                           │  │
│  │                    └─────────┬─────────┘                           │  │
│  └──────────────────────────────┼──────────────────────────────────────┘  │
└──────────────────────────────────┼──────────────────────────────────────────┘
                                   │ HTTP/REST (JSON)
                                   │ Port 5000
┌──────────────────────────────────▼──────────────────────────────────────────┐
│                              SERVER LAYER                                    │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                    .NET 10 Minimal API                                  │ │
│  │  ┌─────────────────────────────────────────────────────────────────┐  │ │
│  │  │                     API Endpoints                                │  │ │
│  │  │  POST /api/calculate        - Binary operations                  │  │ │
│  │  │  POST /api/calculate/unary  - Unary operations                   │  │ │
│  │  └─────────────────────────────────────────────────────────────────┘  │ │
│  │                              │                                         │ │
│  │  ┌─────────────────────────────────────────────────────────────────┐  │ │
│  │  │                  Domain Services                                 │  │ │
│  │  │  ┌───────────────┐  ┌────────────────┐  ┌──────────────────┐   │  │ │
│  │  │  │ BasicOperations│  │TrigOperations  │  │AdvancedOperations│   │  │ │
│  │  │  └───────────────┘  └────────────────┘  └──────────────────┘   │  │ │
│  │  └─────────────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 🗂️ Project Structure

```
aurora-ia-vb62net10/
├── .specify/                          # AURORA-IA artifacts
│   ├── intent.md                      # Intención
│   ├── spec.md                        # Especificación viva
│   ├── plan.md                        # Este archivo
│   └── features/                      # Contratos Gherkin
│       ├── BasicOperations.feature
│       ├── TrigonometricOperations.feature
│       ├── AdvancedOperations.feature
│       └── UserInterface.feature
│
├── src/
│   ├── backend/                       # .NET 10 Backend
│   │   ├── ScientificCalculator.Api/
│   │   │   ├── Program.cs             # Minimal API entry point
│   │   │   ├── Endpoints/
│   │   │   │   └── CalculatorEndpoints.cs
│   │   │   └── ScientificCalculator.Api.csproj
│   │   │
│   │   ├── ScientificCalculator.Core/
│   │   │   ├── Services/
│   │   │   │   ├── ICalculatorService.cs
│   │   │   │   └── CalculatorService.cs
│   │   │   ├── Operations/
│   │   │   │   ├── BasicOperations.cs
│   │   │   │   ├── TrigonometricOperations.cs
│   │   │   │   └── AdvancedOperations.cs
│   │   │   ├── Models/
│   │   │   │   ├── CalculationRequest.cs
│   │   │   │   └── CalculationResponse.cs
│   │   │   └── ScientificCalculator.Core.csproj
│   │   │
│   │   ├── ScientificCalculator.Tests/
│   │   │   ├── Unit/
│   │   │   │   ├── BasicOperationsTests.cs
│   │   │   │   ├── TrigonometricOperationsTests.cs
│   │   │   │   └── AdvancedOperationsTests.cs
│   │   │   ├── Integration/
│   │   │   │   └── ApiIntegrationTests.cs
│   │   │   ├── Contract/
│   │   │   │   └── GherkinContractTests.cs
│   │   │   └── ScientificCalculator.Tests.csproj
│   │   │
│   │   └── ScientificCalculator.sln
│   │
│   └── frontend/                      # React Frontend
│       ├── calculator-ui/
│       │   ├── src/
│       │   │   ├── components/
│       │   │   │   ├── Calculator.tsx
│       │   │   │   ├── Display.tsx
│       │   │   │   ├── Keypad.tsx
│       │   │   │   ├── Button.tsx
│       │   │   │   └── ModeSelector.tsx
│       │   │   ├── hooks/
│       │   │   │   └── useCalculator.ts
│       │   │   ├── services/
│       │   │   │   └── calculatorApi.ts
│       │   │   ├── types/
│       │   │   │   └── calculator.types.ts
│       │   │   ├── App.tsx
│       │   │   ├── App.css
│       │   │   └── main.tsx
│       │   ├── package.json
│       │   ├── tsconfig.json
│       │   └── vite.config.ts
│       │
│       └── e2e/                       # E2E Tests
│           └── calculator.spec.ts
│
├── Scientific-Calculator-VB6/         # Original VB6 (reference)
│
└── docs/
    └── ADRs/                          # Architecture Decision Records
        ├── ADR-001-dotnet10-minimal-api.md
        ├── ADR-002-react-vite.md
        └── ADR-003-gherkin-contracts.md
```

---

## 🔧 Technology Stack

### Backend
| Component | Technology | Version | Justification |
|-----------|------------|---------|---------------|
| Runtime | .NET | 10.0 | Latest LTS, performance, Minimal API |
| API Style | Minimal API | - | Lightweight, fast startup |
| Serialization | System.Text.Json | - | Built-in, performant |
| Documentation | Swagger/OpenAPI | - | Standard API docs |
| Testing | xUnit + FluentAssertions | Latest | Industry standard |
| Contract Testing | Custom Gherkin Runner | - | AURORA-IA requirement |

### Frontend
| Component | Technology | Version | Justification |
|-----------|------------|---------|---------------|
| Framework | React | 18.x | Component-based, ecosystem |
| Language | TypeScript | 5.x | Type safety, IDE support |
| Build Tool | Vite | 5.x | Fast HMR, ESBuild |
| Styling | CSS Modules / Tailwind | - | Scoped styles |
| Testing | Vitest + Testing Library | Latest | Fast, compatible |
| E2E | Playwright | Latest | Cross-browser testing |

---

## 📊 Data Models

### Request/Response DTOs

```csharp
// Backend Models
public record BinaryCalculationRequest(
    string Operation,  // add, subtract, multiply, divide, mod, power
    double Operand1,
    double Operand2
);

public record UnaryCalculationRequest(
    string Operation,  // sin, cos, tan, ln, exp, sqrt, factorial, reciprocal, percentage
    double Operand
);

public record CalculationResponse(
    double Result,
    string Operation,
    bool Success,
    string? Error = null
);
```

```typescript
// Frontend Types
interface BinaryCalculationRequest {
  operation: 'add' | 'subtract' | 'multiply' | 'divide' | 'mod' | 'power';
  operand1: number;
  operand2: number;
}

interface UnaryCalculationRequest {
  operation: 'sin' | 'cos' | 'tan' | 'ln' | 'exp' | 'sqrt' | 'factorial' | 'reciprocal' | 'percentage';
  operand: number;
}

interface CalculationResponse {
  result: number;
  operation: string;
  success: boolean;
  error?: string;
}

interface CalculatorState {
  display: string;
  currentOperation: string | null;
  firstOperand: number | null;
  mode: 'standard' | 'scientific';
  hasDecimalPoint: boolean;
  waitingForSecondOperand: boolean;
}
```

---

## 🔌 API Endpoints

| Method | Endpoint | Request Body | Response | Description |
|--------|----------|--------------|----------|-------------|
| POST | `/api/calculate` | BinaryCalculationRequest | CalculationResponse | Binary operations |
| POST | `/api/calculate/unary` | UnaryCalculationRequest | CalculationResponse | Unary operations |
| GET | `/api/health` | - | `{ status: "healthy" }` | Health check |

### Error Responses

| HTTP Code | Scenario | Response Body |
|-----------|----------|---------------|
| 400 | Invalid operation | `{ success: false, error: "Unknown operation: xyz" }` |
| 400 | Division by zero | `{ success: false, error: "Division by zero" }` |
| 400 | Invalid input | `{ success: false, error: "Invalid operand" }` |
| 400 | Math domain error | `{ success: false, error: "Cannot calculate sqrt of negative number" }` |

---

## 🧪 Testing Strategy

### Test Pyramid

```
        ┌─────────┐
        │   E2E   │  ← 10% - Playwright (critical paths)
        ├─────────┤
        │  API    │  ← 20% - Integration tests
        │ Contract│
        ├─────────┤
        │  Unit   │  ← 70% - xUnit, Vitest
        └─────────┘
```

### Contract Tests (Gherkin)

Los archivos `.feature` sirven como contratos ejecutables:

1. **Parse**: Leer `.feature` files
2. **Map**: Convertir steps a llamadas HTTP
3. **Execute**: Ejecutar contra API real
4. **Assert**: Verificar respuestas

---

## 🚀 Implementation Phases

### Phase 1: Backend Core (2-3 días)
- [ ] Setup .NET 10 solution
- [ ] Implement BasicOperations service
- [ ] Implement TrigonometricOperations service
- [ ] Implement AdvancedOperations service
- [ ] Create Minimal API endpoints
- [ ] Add Swagger documentation
- [ ] Unit tests > 80% coverage

### Phase 2: Contract Tests (1 día)
- [ ] Create Gherkin feature files
- [ ] Implement Gherkin runner
- [ ] Verify all scenarios pass

### Phase 3: Frontend Setup (1-2 días)
- [ ] Setup React + Vite + TypeScript
- [ ] Create component structure
- [ ] Implement useCalculator hook
- [ ] Create API service layer

### Phase 4: Frontend UI (2-3 días)
- [ ] Implement Display component
- [ ] Implement Keypad component
- [ ] Implement mode switching
- [ ] Style with CSS/Tailwind
- [ ] Responsive design

### Phase 5: Integration & Polish (1-2 días)
- [ ] Connect frontend to backend
- [ ] E2E tests with Playwright
- [ ] Performance optimization
- [ ] Accessibility audit
- [ ] Documentation

---

## 🏛️ Architecture Decision Records (ADRs)

### ADR-001: .NET 10 Minimal API

**Context**: Necesitamos un backend para los cálculos matemáticos.

**Decision**: Usar .NET 10 con Minimal API.

**Rationale**:
- Última versión con mejoras de rendimiento
- Minimal API es más simple que Controllers
- Excelente soporte para OpenAPI
- Rápido tiempo de arranque

**Consequences**: 
- (+) Código más conciso
- (+) Mejor rendimiento
- (-) Menos estructura predefinida

### ADR-002: React + Vite

**Context**: Necesitamos un frontend moderno para la calculadora.

**Decision**: Usar React 18 con Vite y TypeScript.

**Rationale**:
- React es el estándar de facto
- Vite ofrece HMR instantáneo
- TypeScript mejora mantenibilidad
- Gran ecosistema de herramientas

**Consequences**:
- (+) Desarrollo rápido
- (+) Type safety
- (+) Componentes reutilizables
- (-) Bundle size inicial

### ADR-003: Gherkin Contracts sin SpecFlow

**Context**: AURORA-IA requiere contratos Gherkin verificables.

**Decision**: Implementar runner Gherkin personalizado en lugar de SpecFlow.

**Rationale**:
- SpecFlow añade mucha complejidad
- Solo necesitamos parse y execute básico
- Más control sobre el proceso
- Alineado con filosofía AURORA-IA

**Consequences**:
- (+) Más ligero
- (+) Control total
- (-) Implementación manual del runner

---

## 📋 Tasks Generation Ready

Este plan está listo para generar tareas en `.specify/tasks/`.

**Siguiente paso**: Ejecutar `/speckit.tasks` para generar tareas detalladas.

---

## 🔗 Traceability Matrix

| Spec Requirement | Plan Component | Implementation |
|------------------|----------------|----------------|
| FR-001 | `/api/calculate` | `CalculatorEndpoints.cs` |
| FR-002 | `/api/calculate/unary` | `TrigonometricOperations.cs` |
| FR-003 | `/api/calculate/unary` | `AdvancedOperations.cs` |
| FR-101-111 | React Components | `calculator-ui/src/components/` |
| NFR-001 | Minimal API | Performance tests |
| NFR-005 | Swagger | `Program.cs` |
