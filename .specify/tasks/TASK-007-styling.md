# Task: Style Calculator with CSS

**Task ID**: TASK-007  
**Priority**: P2  
**Estimated**: 2 hours  
**Status**: Not Started  
**Phase**: Frontend UI  
**Depends On**: TASK-006

---

## Objective

Aplicar estilos CSS modernos a la calculadora, inspirados en el diseño original de VB6 pero con estética contemporánea.

## Design Requirements

### Color Palette

```css
:root {
  --bg-calculator: #2d3436;
  --bg-display: #dfe6e9;
  --bg-button-number: #636e72;
  --bg-button-operator: #fd79a8;
  --bg-button-function: #74b9ff;
  --bg-button-clear: #e17055;
  --text-light: #ffffff;
  --text-dark: #2d3436;
  --shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
}
```

### Layout

- Calculadora centrada en pantalla
- Display en la parte superior
- Selector de modo debajo del display
- Teclado numérico 4x4 en modo estándar
- Botones científicos adicionales en modo científico

### Responsive Breakpoints

- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: > 768px

## Files to Create/Modify

### 1. src/App.css

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.calculator {
  background: var(--bg-calculator);
  border-radius: 20px;
  padding: 20px;
  box-shadow: var(--shadow);
  max-width: 400px;
  width: 100%;
}

.display {
  background: var(--bg-display);
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 15px;
  text-align: right;
  min-height: 80px;
}

.display-value {
  font-size: 2.5rem;
  font-weight: bold;
  color: var(--text-dark);
  word-break: break-all;
}

.operation-indicator {
  font-size: 0.9rem;
  color: #636e72;
  margin-bottom: 5px;
}

.mode-selector {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.mode-selector button {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: #636e72;
  color: white;
  cursor: pointer;
  transition: background 0.3s;
}

.mode-selector button.active {
  background: var(--bg-button-function);
}

.keypad {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.keypad--scientific {
  grid-template-columns: repeat(5, 1fr);
}

.calc-button {
  padding: 20px;
  font-size: 1.3rem;
  font-weight: bold;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: transform 0.1s, box-shadow 0.1s;
}

.calc-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.calc-button:active {
  transform: translateY(0);
}

.calc-button--number {
  background: var(--bg-button-number);
  color: var(--text-light);
}

.calc-button--operator {
  background: var(--bg-button-operator);
  color: var(--text-light);
}

.calc-button--function {
  background: var(--bg-button-function);
  color: var(--text-dark);
}

.calc-button--clear {
  background: var(--bg-button-clear);
  color: var(--text-light);
}

.calc-button--equals {
  background: #00b894;
  color: var(--text-light);
  grid-column: span 2;
}

/* Scientific buttons */
.scientific-buttons {
  display: none;
}

.calculator--scientific .scientific-buttons {
  display: contents;
}

/* Responsive */
@media (max-width: 480px) {
  .calculator {
    border-radius: 0;
    min-height: 100vh;
    padding: 15px;
  }
  
  .calc-button {
    padding: 15px;
    font-size: 1.1rem;
  }
  
  .display-value {
    font-size: 2rem;
  }
}
```

## Acceptance Criteria

- [ ] Estilos aplicados a todos los componentes
- [ ] Calculadora visualmente atractiva
- [ ] Responsive en móvil y desktop
- [ ] Transiciones suaves en botones
- [ ] Colores distinguibles por tipo de botón
- [ ] Display legible con números grandes

## Related

- Feature: UserInterface.feature (responsive scenarios)
- VB6 Original: Inspiración visual
