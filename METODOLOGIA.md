# METODOLOGÍA Y MARCO TEÓRICO

## Proyecto: Simulador de Colas - Hotel Oasis de la Colina

---

## 1. Introducción

La simulación es una técnica que con el tiempo ha tenido una gran relevancia en la actualidad debido a su capacidad para representar sistemas complejos de manera controlada, económica y segura. A través de modelos computacionales o matemáticos, es posible imitar el funcionamiento de procesos reales, lo que facilita su análisis y comprensión sin necesidad de experimentar directamente con la realidad.

El presente proyecto se centra en la implementación de un simulador de colas con llegadas exponenciales y tiempos de servicio uniformes, correspondiente a un modelo de una sola estación (FIFO). El objetivo es trasladar el procedimiento de simulación que normalmente se realiza de forma manual en papel a una herramienta digital, de tal manera que los resultados obtenidos sean equivalentes, pero con mayor rapidez, claridad y posibilidad de replicar escenarios.

---

## 2. Planteamiento del Problema

Los procesos actuales, en especial aquellos que se desarrollan en contextos industriales, económicos y tecnológicos, exigen altos niveles de precisión en la toma de decisiones. Sin embargo, realizar experimentos en entornos reales puede resultar demasiado costoso o riesgoso.

En el ámbito educativo, los estudiantes suelen resolver ejercicios de simulación a mano, registrando llegadas, tiempos de servicio, tiempos de espera y permanencia en el sistema. Este método, aunque útil para el aprendizaje, resulta largo, repetitivo y propenso a errores de cálculo.

**Propuesta de solución**: Desarrollar un software que automatice este proceso, permitiendo ingresar parámetros iniciales y obteniendo como salida los mismos valores que en el procedimiento manual, facilitando la comprensión de los conceptos de teoría de colas.

---

## 3. Objetivos

### 3.1 Objetivo General

Desarrollar un software de simulación de colas que replique los resultados del método manual y que facilite un mejor entendimiento de los procesos de espera en sistemas de una sola estación (FIFO).

### 3.2 Objetivos Específicos

1. Implementar el simulador mediante un software desarrollado con HTML, CSS y JavaScript
2. Implementar una versión en Python para ejecución en consola
3. Comparar los resultados del software con los obtenidos en el cálculo manual
4. Validar los resultados mediante ejemplos numéricos reproducibles
5. Mostrar el procedimiento paso a paso con fórmulas matemáticas renderizadas

---

## 4. Marco Teórico

### 4.1 Concepto de Simulación

Tarifa (s.f.) señala que la simulación permite estudiar fenómenos complejos sin necesidad de intervenir directamente en ellos, lo que facilita anticipar comportamientos y tomar decisiones informadas en entornos controlados. Se convierte así en un recurso fundamental para analizar sistemas que, en condiciones reales, serían demasiado costosos o riesgosos de experimentar.

Shannon (1988) plantea que la simulación es una herramienta que combina arte y ciencia, al integrar modelos matemáticos con la intuición y la experiencia del investigador. Esto significa que, además de fórmulas y algoritmos, es necesario aplicar criterio y conocimiento contextual para obtener resultados útiles.

### 4.2 Tipos de Simulación

Texson (s.f.) clasifica la simulación en diferentes tipos:

- **Simulación Discreta**: Se centra en eventos puntuales como llegadas y servicios
- **Simulación Continua**: Analiza fenómenos que evolucionan constantemente
- **Simulación Monte Carlo**: Emplea números aleatorios para representar incertidumbre
- **Simulación Basada en Agentes**: Modela comportamientos individuales

Nuestro simulador se enmarca en la **simulación discreta**, dado que los eventos (entrada y atención de clientes) ocurren en momentos específicos.

### 4.3 Método de Monte Carlo

Averill (1982) describe la simulación Monte Carlo como una técnica que emplea números aleatorios para representar la incertidumbre en sistemas complejos. Para nuestro proyecto, la generación de números aleatorios es esencial, ya que permite reproducir de manera realista la variabilidad en los tiempos de llegada y servicio.

### 4.4 Ventajas de la Simulación

Toro-Carvajal (2013) sostiene que la simulación ofrece:

- Experimentación sin alterar la realidad
- Ahorro de recursos
- Reducción de riesgos
- Evaluación de diferentes escenarios
- Análisis de sensibilidad

### 4.5 Aplicación Educativa

Trejo-Tapia y García-González (2008) destacan que la simulación constituye una herramienta de aprendizaje activo que facilita la comprensión de fenómenos complejos a través de entornos virtuales.

### 4.6 Importancia de los Datos

Tarifa (s.f.) advierte que la efectividad de la simulación depende de la calidad de los datos empleados, ya que información deficiente puede conducir a conclusiones erróneas. Por ello, es fundamental contar con parámetros de entrada realistas.

---

## 5. Metodología

### 5.1 Enfoque

El desarrollo del proyecto se realizó bajo un **enfoque experimental-computacional**, implementando un simulador de colas con:

- **Distribuciones exponenciales** para tiempos de llegada
- **Distribuciones uniformes** para tiempos de servicio
- **Modelo FIFO** (First In, First Out)
- **Un solo servidor** (modelo de una estación)

### 5.2 Herramientas Implementadas

#### 5.2.1 Versión Python (`Parcial.py`)

Se construyó un archivo en Python con una función principal denominada `sim_cafeteria` encargada de calcular de manera secuencial:

- Tiempos de llegada
- Tiempos de servicio
- Tiempos de inicio y fin de servicio
- Tiempos de espera
- Tiempos totales en el sistema

#### 5.2.2 Versión Web (HTML/CSS/JavaScript)

Se implementó una aplicación web compuesta por:

- **index.html**: Estructura de la interfaz con MathJax
- **style.css**: Diseño visual moderno y adaptativo
- **script.js**: Lógica de simulación y visualización
- **server.js**: API REST para comunicación backend-frontend

### 5.3 Modelo Matemático

#### 5.3.1 Distribución Exponencial (Llegadas)

Los tiempos de llegada se generan mediante:

$$T = -\frac{1}{\lambda} \ln(U)$$

Donde:
- $T$ = Tiempo entre llegadas consecutivas
- $\lambda$ = Tasa media de llegada (clientes por minuto)
- $U$ = Número aleatorio uniforme $[0,1]$

**Justificación**: La distribución exponencial es apropiada para modelar tiempos entre eventos independientes en procesos de Poisson.

#### 5.3.2 Distribución Uniforme (Servicio)

Los tiempos de servicio se calculan mediante:

$$S = a + (b - a) \cdot U$$

Donde:
- $S$ = Tiempo de servicio
- $a$ = Límite inferior del tiempo de servicio
- $b$ = Límite superior del tiempo de servicio
- $U$ = Número aleatorio uniforme $[0,1]$

**Justificación**: La distribución uniforme es adecuada cuando todos los valores en un rango tienen la misma probabilidad.

#### 5.3.3 Utilización del Servidor

$$\rho = \frac{\text{Tiempo Total de Servicio}}{\text{Tiempo de Simulación} \times \text{Número de Servidores}} \times 100\%$$

Esta métrica indica el porcentaje de tiempo que el servidor está ocupado.

### 5.4 Procedimiento de Simulación

Para cada cliente $i$ en la simulación:

1. **Generar tiempo de llegada**:
   - Si $i = 1$: $T_{\text{llegada}}(1) = 0$
   - Si $i > 1$: $T_{\text{llegada}}(i) = T_{\text{llegada}}(i-1) + T_{\text{entre\_llegadas}}$

2. **Generar tiempo de servicio**: 
   - $S_i = a + (b - a) \cdot U$

3. **Calcular inicio de servicio**:
   - $T_{\text{inicio}}(i) = \max(T_{\text{llegada}}(i), T_{\text{fin}}(i-1))$

4. **Calcular fin de servicio**:
   - $T_{\text{fin}}(i) = T_{\text{inicio}}(i) + S_i$

5. **Calcular tiempo de espera**:
   - $T_{\text{espera}}(i) = T_{\text{inicio}}(i) - T_{\text{llegada}}(i)$

6. **Calcular tiempo total**:
   - $T_{\text{total}}(i) = T_{\text{fin}}(i) - T_{\text{llegada}}(i)$

### 5.5 Visualización de Resultados

La aplicación web incluye:

- **Tabla detallada** con todos los clientes procesados
- **Estadísticas globales** (promedios, máximos, mínimos)
- **Fórmulas matemáticas** renderizadas con MathJax
- **Visualización gráfica** del estado del sistema
- **Métricas de desempeño** en tiempo real

### 5.6 Validación

Se realizaron pruebas con distintos valores de parámetros para validar:

- Correctitud de los cálculos matemáticos
- Concordancia entre versión Python y web
- Reproducibilidad con semillas aleatorias
- Comportamiento en casos extremos

---

## 6. Resultados Esperados

### 6.1 Métricas Principales

El simulador calcula y presenta:

1. **Tiempo promedio de espera**: Indica eficiencia del sistema
2. **Tiempo promedio de servicio**: Refleja duración de atención
3. **Tiempo total promedio**: Suma de espera y servicio
4. **Utilización del servidor**: Porcentaje de ocupación
5. **Máximo tiempo de espera**: Peor caso observado
6. **Mínimo tiempo de espera**: Mejor caso observado

### 6.2 Interpretación

- **Tiempo de espera bajo** (<2 min): Sistema eficiente
- **Tiempo de espera moderado** (2-5 min): Aceptable
- **Tiempo de espera alto** (>5 min): Requiere optimización
- **Utilización 30-70%**: Equilibrio óptimo
- **Utilización >85%**: Sistema saturado

---

## 7. Conclusiones

1. La simulación se ha convertido en una herramienta esencial para la investigación y la práctica en diferentes disciplinas.

2. El simulador desarrollado permite automatizar el proceso manual de cálculo, reduciendo errores y aumentando la eficiencia.

3. La implementación de dos versiones (web y consola) facilita el acceso y uso en diferentes contextos educativos.

4. La visualización de fórmulas matemáticas y cálculos paso a paso contribuye al entendimiento conceptual del modelo.

5. El uso de distribuciones estocásticas realistas (exponencial y uniforme) permite modelar sistemas de colas de manera precisa.

6. Las métricas calculadas (tiempo de espera, utilización, etc.) proporcionan información valiosa para la toma de decisiones.

---

## 8. Referencias Bibliográficas

1. Shannon, R. E. (1988). *Systems Simulation: The Art and Science*. Prentice-Hall.

2. Averill, M. L. (1982). *Simulation Modeling and Analysis*. McGraw-Hill.

3. Toro-Carvajal, J. J. (2013). La simulación como herramienta de optimización de procesos.

4. Trejo-Tapia, G., & García-González, A. (2008). La simulación en la educación: Una estrategia de aprendizaje activo.

5. Tarifa, E. E. (s.f.). *Teoría de Colas y Simulación de Eventos Discretos*.

6. Texson (s.f.). Tipos y clasificación de simulaciones.

---

## 9. Anexos

### Anexo A: Ejemplo de Cálculo Manual

**Parámetros**:
- λ = 0.5 clientes/min
- a = 2 min
- b = 5 min

**Cliente 1**:
- U_llegada = 0.7234
- T_entre_llegadas = -(1/0.5) × ln(0.7234) = 0.65 min
- T_llegada = 0.65 min
- U_servicio = 0.4521
- S = 2 + (5-2) × 0.4521 = 3.36 min
- T_inicio = 0.65 min
- T_fin = 0.65 + 3.36 = 4.01 min
- T_espera = 0 min
- T_total = 3.36 min

### Anexo B: Comandos de Ejecución

**Versión Web**:
```bash
npm install
npm start
```

**Versión Python**:
```bash
python Parcial.py
```

---

*Documento elaborado: Noviembre 2025*
*Proyecto de Simulación - Hotel Oasis de la Colina*
