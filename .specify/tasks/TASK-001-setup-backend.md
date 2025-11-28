# Task: Setup Backend .NET 10 Solution

**Task ID**: TASK-001  
**Priority**: P1  
**Estimated**: 1 hour  
**Status**: Not Started  
**Phase**: Backend Core

---

## Objective

Crear la estructura base del proyecto .NET 10 con Minimal API, incluyendo la solución y los proyectos necesarios.

## Prerequisites

- .NET 10 SDK instalado
- VS Code o Visual Studio

## Steps

### 1. Crear directorio y solución

```bash
mkdir -p src/backend
cd src/backend
dotnet new sln -n ScientificCalculator
```

### 2. Crear proyecto API

```bash
dotnet new webapi -n ScientificCalculator.Api -minimal
dotnet sln add ScientificCalculator.Api
```

### 3. Crear proyecto Core (Domain)

```bash
dotnet new classlib -n ScientificCalculator.Core
dotnet sln add ScientificCalculator.Core
```

### 4. Crear proyecto Tests

```bash
dotnet new xunit -n ScientificCalculator.Tests
dotnet sln add ScientificCalculator.Tests
```

### 5. Añadir referencias entre proyectos

```bash
dotnet add ScientificCalculator.Api reference ScientificCalculator.Core
dotnet add ScientificCalculator.Tests reference ScientificCalculator.Core
dotnet add ScientificCalculator.Tests reference ScientificCalculator.Api
```

### 6. Añadir paquetes necesarios

```bash
# En Api
cd ScientificCalculator.Api
dotnet add package Swashbuckle.AspNetCore

# En Tests
cd ../ScientificCalculator.Tests
dotnet add package FluentAssertions
dotnet add package Microsoft.AspNetCore.Mvc.Testing
```

## Acceptance Criteria

- [ ] La solución compila sin errores
- [ ] Estructura de directorios correcta
- [ ] Referencias entre proyectos configuradas
- [ ] `dotnet build` exitoso

## Related

- Spec: FR-001 a FR-008
- Plan: Backend Core Phase
- Feature: BasicOperations.feature
