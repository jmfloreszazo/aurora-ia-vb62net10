# Feature Specification: Scientific Calculator

**Feature Branch**: `main`  
**Created**: 2025-11-28  
**Status**: Draft  
**Input**: Modernización de Scientific Calculator VB6 a .NET 10 + React  
**Metodología**: AURORA-IA™

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Operaciones Aritméticas Básicas (Priority: P1)

Como usuario, quiero realizar operaciones matemáticas básicas (suma, resta, multiplicación, división) para resolver cálculos cotidianos.

**Why this priority**: Es la funcionalidad core de cualquier calculadora. Sin esto, el producto no tiene valor mínimo viable.

**Independent Test**: Puede probarse completamente con la API REST haciendo POST a `/api/calculate` con operaciones básicas.

**Acceptance Scenarios**:

1. **Given** el usuario tiene los números 5 y 3, **When** solicita la suma, **Then** el resultado es 8
2. **Given** el usuario tiene los números 10 y 4, **When** solicita la resta, **Then** el resultado es 6
3. **Given** el usuario tiene los números 7 y 6, **When** solicita la multiplicación, **Then** el resultado es 42
4. **Given** el usuario tiene los números 20 y 5, **When** solicita la división, **Then** el resultado es 4
5. **Given** el usuario intenta dividir por cero, **When** solicita la división, **Then** recibe error 400 con mensaje "División por cero no permitida"

---

### User Story 2 - Funciones Trigonométricas (Priority: P1)

Como usuario científico, quiero calcular funciones trigonométricas (seno, coseno, tangente) para resolver problemas de física e ingeniería.

**Why this priority**: Diferenciador clave de una calculadora científica vs básica. Esencial para el MVP científico.

**Independent Test**: API endpoint `/api/calculate/trigonometric` con funciones sin, cos, tan.

**Acceptance Scenarios**:

1. **Given** el ángulo es 0 radianes, **When** calculo el seno, **Then** el resultado es 0
2. **Given** el ángulo es π/2 radianes, **When** calculo el seno, **Then** el resultado es 1
3. **Given** el ángulo es 0 radianes, **When** calculo el coseno, **Then** el resultado es 1
4. **Given** el ángulo es π radianes, **When** calculo el coseno, **Then** el resultado es -1
5. **Given** el ángulo es 0 radianes, **When** calculo la tangente, **Then** el resultado es 0
6. **Given** el ángulo es π/2 radianes, **When** calculo la tangente, **Then** recibe error indicando valor indefinido

---

### User Story 3 - Funciones Matemáticas Avanzadas (Priority: P2)

Como usuario científico, quiero usar funciones matemáticas avanzadas (logaritmo, exponencial, raíz cuadrada, factorial, recíproco, módulo, potencia) para cálculos complejos.

**Why this priority**: Completa el conjunto de funciones científicas. Importante pero no bloqueante para MVP inicial.

**Independent Test**: API endpoint `/api/calculate/advanced` con cada función.

**Acceptance Scenarios**:

1. **Given** el número es e (2.71828...), **When** calculo el logaritmo natural, **Then** el resultado es 1
2. **Given** el exponente es 1, **When** calculo e^x, **Then** el resultado es e (≈2.71828)
3. **Given** el número es 16, **When** calculo la raíz cuadrada, **Then** el resultado es 4
4. **Given** el número es 5, **When** calculo el factorial, **Then** el resultado es 120
5. **Given** el número es 4, **When** calculo el recíproco, **Then** el resultado es 0.25
6. **Given** los números son 17 y 5, **When** calculo el módulo, **Then** el resultado es 2
7. **Given** la base es 2 y el exponente es 10, **When** calculo la potencia, **Then** el resultado es 1024
8. **Given** el número es negativo, **When** calculo la raíz cuadrada, **Then** recibe error 400

---

### User Story 4 - Porcentaje (Priority: P2)

Como usuario, quiero calcular porcentajes para operaciones financieras y cotidianas.

**Why this priority**: Funcionalidad común y útil, pero no crítica para el MVP científico.

**Independent Test**: API endpoint `/api/calculate/percentage`.

**Acceptance Scenarios**:

1. **Given** el número es 50, **When** calculo el porcentaje, **Then** el resultado es 0.5
2. **Given** el número es 100, **When** calculo el porcentaje, **Then** el resultado es 1
3. **Given** el número es 25, **When** calculo el porcentaje, **Then** el resultado es 0.25

---

### User Story 5 - Interfaz de Usuario React (Priority: P1)

Como usuario, quiero una interfaz visual moderna con display numérico y teclado virtual para interactuar con la calculadora de forma intuitiva.

**Why this priority**: Sin UI, el usuario no puede interactuar con el sistema. Crítico para usabilidad.

**Independent Test**: Tests E2E con React Testing Library / Playwright.

**Acceptance Scenarios**:

1. **Given** la calculadora está en estado inicial, **When** el usuario la abre, **Then** el display muestra "0"
2. **Given** el display muestra "0", **When** el usuario presiona "5", **Then** el display muestra "5"
3. **Given** el display muestra "12", **When** el usuario presiona "C" (borrar), **Then** el display muestra "1"
4. **Given** el display muestra cualquier valor, **When** el usuario presiona "CE" (limpiar), **Then** el display muestra "0"
5. **Given** el display muestra "5", **When** el usuario presiona ".", **Then** el display muestra "5."
6. **Given** el display ya tiene un punto decimal, **When** el usuario presiona ".", **Then** no se añade otro punto

---

### User Story 6 - Modos de Calculadora (Priority: P3)

Como usuario, quiero cambiar entre modo Estándar y Científico para mostrar/ocultar funciones avanzadas según mis necesidades.

**Why this priority**: Mejora UX pero no bloquea funcionalidad core.

**Independent Test**: Toggle de modo en UI y verificar visibilidad de botones.

**Acceptance Scenarios**:

1. **Given** la calculadora está en modo Estándar, **When** el usuario cambia a Científico, **Then** aparecen los botones de funciones trigonométricas y avanzadas
2. **Given** la calculadora está en modo Científico, **When** el usuario cambia a Estándar, **Then** se ocultan los botones científicos

---

### Edge Cases

- ¿Qué pasa cuando el resultado excede los límites de precisión de double?
- ¿Cómo manejar overflow en factorial de números grandes (n > 170)?
- ¿Qué ocurre con tangente en π/2 (valor indefinido)?
- ¿Cómo manejar logaritmo de números ≤ 0?
- ¿Qué pasa con raíz cuadrada de números negativos?
- ¿Límite de caracteres en el display?
- ¿Manejo de notación científica para números muy grandes/pequeños?

---

## Requirements *(mandatory)*

### Functional Requirements - Backend API

- **FR-001**: Sistema DEBE exponer endpoint `POST /api/calculate` para operaciones binarias (suma, resta, mult, div)
- **FR-002**: Sistema DEBE exponer endpoint `POST /api/calculate/trigonometric` para sin, cos, tan
- **FR-003**: Sistema DEBE exponer endpoint `POST /api/calculate/advanced` para ln, exp, sqrt, factorial, reciprocal, mod, power
- **FR-004**: Sistema DEBE exponer endpoint `POST /api/calculate/percentage` para cálculo de porcentaje
- **FR-005**: Sistema DEBE retornar HTTP 400 con mensaje descriptivo para operaciones inválidas
- **FR-006**: Sistema DEBE validar todos los inputs antes de procesar
- **FR-007**: Sistema DEBE manejar precisión decimal hasta 15 dígitos significativos
- **FR-008**: Sistema DEBE soportar CORS para comunicación con frontend

### Functional Requirements - Frontend React

- **FR-101**: UI DEBE mostrar display numérico alineado a la derecha
- **FR-102**: UI DEBE tener teclado numérico (0-9) y punto decimal
- **FR-103**: UI DEBE tener botones de operaciones básicas (+, -, ×, /)
- **FR-104**: UI DEBE tener botones científicos (sin, cos, tan, ln, exp, √, n!, 1/n, mod, ^)
- **FR-105**: UI DEBE tener botón de porcentaje (%)
- **FR-106**: UI DEBE tener botón "C" para borrar último carácter
- **FR-107**: UI DEBE tener botón "CE" para limpiar todo
- **FR-108**: UI DEBE tener botón "=" para ejecutar cálculo
- **FR-109**: UI DEBE permitir cambiar entre modo Estándar y Científico
- **FR-110**: UI DEBE prevenir múltiples puntos decimales en un número
- **FR-111**: UI DEBE ser responsive (desktop y móvil)

### Non-Functional Requirements

- **NFR-001**: API debe responder en < 100ms (p95)
- **NFR-002**: Frontend debe cargar en < 2 segundos
- **NFR-003**: Cobertura de tests > 80%
- **NFR-004**: Lighthouse Performance Score > 90
- **NFR-005**: API debe tener documentación OpenAPI/Swagger

---

### Key Entities

- **CalculationRequest**: Representa una solicitud de cálculo
  - `Operation`: string (add, subtract, multiply, divide, sin, cos, tan, ln, exp, sqrt, factorial, reciprocal, mod, power, percentage)
  - `Operand1`: double (primer operando)
  - `Operand2`: double? (segundo operando, opcional para operaciones unarias)

- **CalculationResponse**: Representa el resultado de un cálculo
  - `Result`: double (resultado del cálculo)
  - `Operation`: string (operación realizada)
  - `Success`: bool (indica si fue exitoso)
  - `Error`: string? (mensaje de error si aplica)

- **CalculatorState**: Estado del frontend
  - `Display`: string (valor mostrado)
  - `CurrentOperation`: string? (operación pendiente)
  - `FirstOperand`: double? (primer operando almacenado)
  - `Mode`: enum (Standard, Scientific)
  - `HasDecimalPoint`: bool (control de punto decimal)

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% de las operaciones del VB6 original funcionan correctamente en la nueva versión
- **SC-002**: Todos los escenarios Gherkin pasan (> 95% verde)
- **SC-003**: API responde en < 100ms para el percentil 95
- **SC-004**: Cobertura de tests unitarios > 80%
- **SC-005**: La UI es usable en dispositivos móviles (viewport 375px+)
- **SC-006**: Lighthouse score > 90 en Performance, Accessibility, Best Practices
- **SC-007**: Zero errores de consola en uso normal
- **SC-008**: Tiempo de desarrollo < 2 semanas con asistencia IA

---

## API Contract Preview

```yaml
openapi: 3.0.0
info:
  title: Scientific Calculator API
  version: 1.0.0

paths:
  /api/calculate:
    post:
      summary: Perform binary calculation
      requestBody:
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/BinaryCalculationRequest'
      responses:
        '200':
          description: Successful calculation
        '400':
          description: Invalid operation

  /api/calculate/unary:
    post:
      summary: Perform unary calculation (sin, cos, sqrt, etc.)
      requestBody:
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/UnaryCalculationRequest'
      responses:
        '200':
          description: Successful calculation
        '400':
          description: Invalid operation

components:
  schemas:
    BinaryCalculationRequest:
      type: object
      properties:
        operation:
          type: string
          enum: [add, subtract, multiply, divide, mod, power]
        operand1:
          type: number
        operand2:
          type: number
      required: [operation, operand1, operand2]

    UnaryCalculationRequest:
      type: object
      properties:
        operation:
          type: string
          enum: [sin, cos, tan, ln, exp, sqrt, factorial, reciprocal, percentage]
        operand:
          type: number
      required: [operation, operand]

    CalculationResponse:
      type: object
      properties:
        result:
          type: number
        operation:
          type: string
        success:
          type: boolean
        error:
          type: string
          nullable: true
```

---

## Traceability

| Funcionalidad VB6 | User Story | Requirement | Test |
|-------------------|------------|-------------|------|
| Com0-Com9 (números) | US-5 | FR-102 | UI tests |
| Comadd (+) | US-1 | FR-001 | BasicOperations.feature |
| Comsub (-) | US-1 | FR-001 | BasicOperations.feature |
| Commult (×) | US-1 | FR-001 | BasicOperations.feature |
| Comdiv (/) | US-1 | FR-001 | BasicOperations.feature |
| ComSin | US-2 | FR-002 | TrigonometricOperations.feature |
| ComCos | US-2 | FR-002 | TrigonometricOperations.feature |
| ComTan | US-2 | FR-002 | TrigonometricOperations.feature |
| ComLog (Ln) | US-3 | FR-003 | AdvancedOperations.feature |
| ComExp | US-3 | FR-003 | AdvancedOperations.feature |
| ComSqrt | US-3 | FR-003 | AdvancedOperations.feature |
| ComFact (n!) | US-3 | FR-003 | AdvancedOperations.feature |
| ComRcpl (1/n) | US-3 | FR-003 | AdvancedOperations.feature |
| ComMod | US-3 | FR-003 | AdvancedOperations.feature |
| Compercent (%) | US-4 | FR-004 | AdvancedOperations.feature |
| Compt (.) | US-5 | FR-102, FR-110 | UI tests |
| ComC (borrar) | US-5 | FR-106 | UI tests |
| ComCE (limpiar) | US-5 | FR-107 | UI tests |
| Comans (=) | US-5 | FR-108 | UI tests |
| basic/Scientific menu | US-6 | FR-109 | UI tests |

---

**Siguiente paso**: Crear `plan.md` con el diseño técnico detallado.
