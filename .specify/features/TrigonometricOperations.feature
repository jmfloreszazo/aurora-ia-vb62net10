# language: es
@backend @api @priority-p1 @scientific
Feature: Operaciones Trigonométricas
  Como usuario científico de la calculadora
  Quiero calcular funciones trigonométricas
  Para resolver problemas de física e ingeniería

  Background:
    Given la API de calculadora está disponible en "/api/calculate/unary"

  # ============================================
  # SENO
  # ============================================
  @seno @happy-path
  Scenario Outline: Cálculo del seno
    When envío una solicitud POST con operación "sin" y operando <operand>
    Then la respuesta tiene código HTTP 200
    And el resultado es aproximadamente <expected> con tolerancia 0.0001
    And el campo "success" es true

    Examples:
      | operand          | expected |
      | 0                | 0        |
      | 1.5707963267949  | 1        |
      | 3.14159265358979 | 0        |
      | 0.5235987755983  | 0.5      |

  # ============================================
  # COSENO
  # ============================================
  @coseno @happy-path
  Scenario Outline: Cálculo del coseno
    When envío una solicitud POST con operación "cos" y operando <operand>
    Then la respuesta tiene código HTTP 200
    And el resultado es aproximadamente <expected> con tolerancia 0.0001
    And el campo "success" es true

    Examples:
      | operand          | expected |
      | 0                | 1        |
      | 3.14159265358979 | -1       |
      | 1.5707963267949  | 0        |
      | 1.0471975511966  | 0.5      |

  # ============================================
  # TANGENTE
  # ============================================
  @tangente @happy-path
  Scenario Outline: Cálculo de la tangente
    When envío una solicitud POST con operación "tan" y operando <operand>
    Then la respuesta tiene código HTTP 200
    And el resultado es aproximadamente <expected> con tolerancia 0.0001
    And el campo "success" es true

    Examples:
      | operand          | expected   |
      | 0                | 0          |
      | 0.7853981633974  | 1          |
      | 0.5235987755983  | 0.57735027 |

  @tangente @edge-case
  Scenario: Tangente en valores cercanos a π/2 produce valores muy grandes
    When envío una solicitud POST con operación "tan" y operando 1.5707963267949
    Then la respuesta tiene código HTTP 200
    And el resultado absoluto es mayor que 1000000
    And el campo "success" es true

  # ============================================
  # VALIDACIONES
  # ============================================
  @error @operacion-invalida
  Scenario: Operación trigonométrica desconocida debe retornar error
    When envío una solicitud POST con operación "cot" y operando 1
    Then la respuesta tiene código HTTP 400
    And el campo "success" es false
    And el campo "error" contiene "Unknown operation"
