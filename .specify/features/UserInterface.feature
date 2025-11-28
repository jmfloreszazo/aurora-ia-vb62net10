# language: es
@frontend @ui @priority-p1
Feature: Interfaz de Usuario de la Calculadora
  Como usuario de la calculadora científica
  Quiero una interfaz visual moderna e intuitiva
  Para realizar cálculos de forma fácil y rápida

  # ============================================
  # ESTADO INICIAL
  # ============================================
  @estado-inicial
  Scenario: La calculadora se inicia con display en cero
    Given abro la aplicación de calculadora
    Then el display muestra "0"
    And el modo actual es "standard"

  # ============================================
  # ENTRADA DE NÚMEROS
  # ============================================
  @entrada-numeros @happy-path
  Scenario Outline: Presionar dígitos actualiza el display
    Given el display muestra "0"
    When presiono el botón "<digit>"
    Then el display muestra "<expected>"

    Examples:
      | digit | expected |
      | 1     | 1        |
      | 5     | 5        |
      | 9     | 9        |
      | 0     | 0        |

  @entrada-numeros @happy-path
  Scenario: Construir número de múltiples dígitos
    Given el display muestra "0"
    When presiono el botón "1"
    And presiono el botón "2"
    And presiono el botón "3"
    Then el display muestra "123"

  @entrada-numeros @cero-inicial
  Scenario: Ceros iniciales no se acumulan
    Given el display muestra "0"
    When presiono el botón "0"
    And presiono el botón "0"
    Then el display muestra "0"

  # ============================================
  # PUNTO DECIMAL
  # ============================================
  @punto-decimal @happy-path
  Scenario: Añadir punto decimal a número entero
    Given el display muestra "5"
    When presiono el botón "."
    Then el display muestra "5."

  @punto-decimal @edge-case
  Scenario: No se permite más de un punto decimal
    Given el display muestra "5.5"
    When presiono el botón "."
    Then el display muestra "5.5"

  @punto-decimal @edge-case
  Scenario: Punto decimal en display vacío añade cero
    Given el display muestra "0"
    When presiono el botón "."
    Then el display muestra "0."

  # ============================================
  # BORRADO
  # ============================================
  @borrado @backspace
  Scenario: Borrar último carácter
    Given el display muestra "123"
    When presiono el botón "C"
    Then el display muestra "12"

  @borrado @backspace
  Scenario: Borrar hasta quedar vacío muestra cero
    Given el display muestra "1"
    When presiono el botón "C"
    Then el display muestra "0"

  @borrado @limpiar
  Scenario: Limpiar todo el display
    Given el display muestra "12345"
    When presiono el botón "CE"
    Then el display muestra "0"

  # ============================================
  # OPERACIONES BÁSICAS
  # ============================================
  @operaciones @suma
  Scenario: Realizar una suma
    Given el display muestra "0"
    When presiono el botón "5"
    And presiono el botón "+"
    And presiono el botón "3"
    And presiono el botón "="
    Then el display muestra "8"

  @operaciones @resta
  Scenario: Realizar una resta
    Given el display muestra "0"
    When presiono el botón "1"
    And presiono el botón "0"
    And presiono el botón "-"
    And presiono el botón "4"
    And presiono el botón "="
    Then el display muestra "6"

  @operaciones @multiplicacion
  Scenario: Realizar una multiplicación
    Given el display muestra "0"
    When presiono el botón "7"
    And presiono el botón "×"
    And presiono el botón "6"
    And presiono el botón "="
    Then el display muestra "42"

  @operaciones @division
  Scenario: Realizar una división
    Given el display muestra "0"
    When presiono el botón "2"
    And presiono el botón "0"
    And presiono el botón "/"
    And presiono el botón "5"
    And presiono el botón "="
    Then el display muestra "4"

  @operaciones @error
  Scenario: División por cero muestra error
    Given el display muestra "0"
    When presiono el botón "1"
    And presiono el botón "0"
    And presiono el botón "/"
    And presiono el botón "0"
    And presiono el botón "="
    Then el display muestra "Error"

  # ============================================
  # MODO CIENTÍFICO
  # ============================================
  @modo @cambio
  Scenario: Cambiar a modo científico
    Given la calculadora está en modo "standard"
    When selecciono el modo "scientific"
    Then los botones científicos están visibles
    And el botón "Sin" está visible
    And el botón "Cos" está visible
    And el botón "Tan" está visible
    And el botón "Ln" está visible
    And el botón "√" está visible
    And el botón "n!" está visible

  @modo @cambio
  Scenario: Cambiar a modo estándar oculta botones científicos
    Given la calculadora está en modo "scientific"
    When selecciono el modo "standard"
    Then los botones científicos no están visibles

  # ============================================
  # OPERACIONES CIENTÍFICAS
  # ============================================
  @scientific @seno
  Scenario: Calcular seno de cero
    Given la calculadora está en modo "scientific"
    And el display muestra "0"
    When presiono el botón "Sin"
    Then el display muestra "0"

  @scientific @raiz
  Scenario: Calcular raíz cuadrada
    Given la calculadora está en modo "scientific"
    And el display muestra "0"
    When presiono el botón "1"
    And presiono el botón "6"
    And presiono el botón "√"
    Then el display muestra "4"

  @scientific @factorial
  Scenario: Calcular factorial
    Given la calculadora está en modo "scientific"
    And el display muestra "0"
    When presiono el botón "5"
    And presiono el botón "n!"
    Then el display muestra "120"

  # ============================================
  # RESPONSIVE
  # ============================================
  @responsive @mobile
  Scenario: La calculadora es usable en móvil
    Given el viewport es 375px de ancho
    When abro la aplicación de calculadora
    Then todos los botones son accesibles
    And el display es visible
    And no hay scroll horizontal

  @responsive @desktop
  Scenario: La calculadora se adapta a pantalla grande
    Given el viewport es 1920px de ancho
    When abro la aplicación de calculadora
    Then la calculadora está centrada
    And mantiene proporciones adecuadas

  # ============================================
  # ACCESIBILIDAD
  # ============================================
  @accessibility
  Scenario: Los botones tienen labels accesibles
    Given abro la aplicación de calculadora
    Then todos los botones tienen aria-label apropiado
    And el display tiene role="status"
    And se puede navegar con teclado
