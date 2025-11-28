# Scientific Calculator - VB6 to .NET 10 + React Migration

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![.NET](https://img.shields.io/badge/.NET-10.0-purple)
![React](https://img.shields.io/badge/React-19-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6)
![Tests](https://img.shields.io/badge/Tests-192%20Passing-brightgreen)
![Methodology](https://img.shields.io/badge/Methodology-AURORA--IA™-gold)

**Modernización de una calculadora científica de Visual Basic 6 a una arquitectura moderna**

</div>

---

## 📖 Descripción

Este proyecto migra una calculadora científica legacy de **Visual Basic 6** a una arquitectura moderna con:

- **Backend**: .NET 10 Minimal API con Response Caching y Compression
- **Frontend**: React 19 + TypeScript + Vite con soporte completo de Accesibilidad
- **Testing**: 192 tests (Unit, Integration, SpecFlow Gherkin, E2E Playwright)
- **Metodología**: AURORA-IA™ (AI-Unified Requirements, Orchestration, Reasoning & Automation)

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + TypeScript)             │
│                         Port 5173                            │
└─────────────────────────────────────────────────────────────┘
                              │ HTTP/REST
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                Backend (.NET 10 Minimal API)                 │
│                         Port 5044                            │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │           Calculator Service (Domain Logic)          │    │
│  ├──────────────┬──────────────┬───────────────────────┤    │
│  │ Basic Ops    │ Scientific   │ Trigonometric         │    │
│  └──────────────┴──────────────┴───────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- .NET 10 SDK
- Node.js 20+
- npm or yarn

### Backend

```bash
cd src/backend
dotnet restore
dotnet build
dotnet run --project ScientificCalculator.Api --urls="http://localhost:5044"
```

API disponible en: `http://localhost:5044/swagger`

### Frontend

```bash
cd src/frontend/calculator-ui
npm install
npm run dev
```

App disponible en: `http://localhost:5173`

## 📚 Metodología AURORA-IA™

Este proyecto sigue la metodología AURORA-IA para desarrollo asistido por IA:

```
Intención → Especificación → Plan → Contratos → Implementación → Verificación
```

### Artefactos

| Archivo | Propósito |
|---------|-----------|
| `.specify/intent.md` | Intención y objetivos del proyecto |
| `.specify/spec.md` | Especificación viva con User Stories |
| `.specify/plan.md` | Plan técnico y arquitectura |
| `.specify/features/*.feature` | Contratos de comportamiento (Gherkin) |
| `.specify/tasks/*.md` | Tareas de implementación |
| `.specify/checklist.md` | Checklist de verificación |

## 🧮 Funcionalidades

### Operaciones Básicas
- ➕ Suma
- ➖ Resta  
- ✖️ Multiplicación
- ➗ División

### Operaciones Científicas
- 📐 Sin, Cos, Tan (trigonometría)
- 📈 Logaritmo natural (Ln)
- 📊 Exponencial (e^x)
- √ Raíz cuadrada
- ! Factorial
- 1/n Recíproco
- % Porcentaje
- ^ Potencia
- mod Módulo

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/calculate` | Operaciones binarias |
| `POST` | `/api/calculate/unary` | Operaciones unarias |
| `GET` | `/api/health` | Health check |

### Ejemplo de uso

```bash
# Suma
curl -X POST http://localhost:5044/api/calculate \
  -H "Content-Type: application/json" \
  -d '{"operation":"add","operand1":5,"operand2":3}'

# Raíz cuadrada
curl -X POST http://localhost:5044/api/calculate/unary \
  -H "Content-Type: application/json" \
  -d '{"operation":"sqrt","operand":16}'
```

## 🧪 Testing

### Backend Tests (146 tests)

```bash
cd src/backend
dotnet test --verbosity normal
```

Incluye:
- ✅ 100 Unit Tests (xUnit + FluentAssertions)
- ✅ 46 SpecFlow Gherkin Contract Tests

### Frontend E2E Tests (46 tests)

```bash
cd src/frontend
npx playwright install
npx playwright test
```

Incluye:
- ✅ Basic Operations (addition, subtraction, multiplication, division)
- ✅ Scientific Operations (sin, cos, tan, sqrt, ln, exp, factorial, power)
- ✅ User Interface (display, mode switching, history)
- ✅ Accessibility (WCAG 2.1 compliance with axe-core)

## ♿ Accesibilidad

- **ARIA Labels**: Todos los botones tienen etiquetas descriptivas
- **ARIA Live Regions**: Actualizaciones del display anunciadas a tecnologías asistivas
- **Navegación por Teclado**: Soporte completo (0-9, +, -, *, /, =, Enter, Esc)
- **WCAG 2.1 Compliance**: Verificado con axe-core

## 📁 Estructura del Proyecto

```
aurora-ia-vb62net10/
├── .specify/                    # AURORA-IA artifacts
│   ├── intent.md
│   ├── spec.md
│   ├── plan.md
│   ├── checklist.md
│   ├── features/               # Gherkin contracts
│   └── tasks/                  # Implementation tasks
├── src/
│   ├── backend/               # .NET 10 API
│   │   ├── ScientificCalculator.Api/
│   │   ├── ScientificCalculator.Core/
│   │   └── ScientificCalculator.Tests/
│   └── frontend/              # React app
│       ├── src/
│       │   ├── components/    # Calculator, Display, Button, Keypad, History
│       │   ├── hooks/         # useCalculator
│       │   ├── services/      # API client
│       │   └── types/         # TypeScript definitions
│       └── e2e/               # Playwright E2E tests
├── Scientific-Calculator-VB6/  # Original VB6 (reference)
└── docs/
    └── ADRs/                   # Architecture decisions
```

## 📜 License

MIT

## 🙏 Acknowledgments

- Proyecto VB6 original como base funcional
- Metodología AURORA-IA™ para desarrollo guiado por intención
- SpecKit para gestión de especificaciones
