# 📚 EJEMPLOS DE USO ACADÉMICO

## Simulador de Colas - Hotel Oasis de la Colina

Este documento proporciona ejemplos prácticos de uso del simulador para fines educativos y de investigación.

---

## 📖 Ejemplo 1: Simulación Básica Manual vs. Automatizada

### Escenario
Una cafetería del hotel tiene 1 servidor y desea analizar el comportamiento con:
- λ (lambda) = 0.5 clientes/minuto
- Tiempo de servicio: Uniforme [2, 5] minutos
- 10 clientes

### Procedimiento Manual (Tradicional)

#### Cliente 1
```
1. Generar U_llegada = 0.7234
2. Calcular tiempo entre llegadas:
   T = -(1/0.5) × ln(0.7234)
   T = -2 × (-0.3240)
   T = 0.648 minutos

3. Tiempo de llegada = 0 (primer cliente)

4. Generar U_servicio = 0.4521
5. Calcular tiempo de servicio:
   S = 2 + (5-2) × 0.4521
   S = 2 + 3 × 0.4521
   S = 2 + 1.356
   S = 3.356 minutos

6. Inicio de servicio = 0 (no hay cola)
7. Fin de servicio = 0 + 3.356 = 3.356 minutos
8. Tiempo de espera = 0 - 0 = 0 minutos
9. Tiempo total = 3.356 - 0 = 3.356 minutos
```

#### Cliente 2
```
1. Generar U_llegada = 0.5892
2. T = -(1/0.5) × ln(0.5892) = 1.059 minutos
3. Tiempo de llegada = 0.648 + 1.059 = 1.707 minutos
4. U_servicio = 0.6783
5. S = 2 + (5-2) × 0.6783 = 4.035 minutos
6. Inicio = max(1.707, 3.356) = 3.356 minutos
7. Fin = 3.356 + 4.035 = 7.391 minutos
8. Espera = 3.356 - 1.707 = 1.649 minutos
9. Total = 7.391 - 1.707 = 5.684 minutos
```

### Procedimiento Automatizado (Simulador Web)

1. Abre `http://localhost:3000`
2. Configura:
   - Número de escritorios: `1`
   - Tasa de llegada (λ): `0.5`
   - Tiempo mínimo (a): `2`
   - Tiempo máximo (b): `5`
   - Tiempo de simulación: `60` minutos
3. Clic en "Iniciar Simulación"
4. Observa la tabla detallada con todos los cálculos

### Procedimiento Automatizado (Python)

```bash
python Parcial.py
```

```
Número de clientes a simular: 10
Tasa de llegada (λ - lambda) [clientes/min]: 0.5
Tiempo mínimo de servicio (a) [minutos]: 2
Tiempo máximo de servicio (b) [minutos]: 5
¿Mostrar cálculos paso a paso? (s/n): s
¿Usar semilla para reproducibilidad? (s/n): s
Ingresa la semilla (número entero): 42
```

**Resultado**: Obtendrás exactamente los mismos cálculos que el procedimiento manual, pero automatizados.

---

## 📊 Ejemplo 2: Análisis de Utilización del Servidor

### Objetivo
Determinar si el servidor está bien dimensionado.

### Escenarios a Probar

#### Escenario A: Baja Demanda
```
λ = 0.3 clientes/min
Servicio: Uniforme [2, 5] min
Tiempo: 480 min (8 horas)
```

**Resultado Esperado**:
- Utilización: 30-40%
- Interpretación: Servidor subutilizado, costos altos

#### Escenario B: Demanda Óptima
```
λ = 0.5 clientes/min
Servicio: Uniforme [2, 5] min
Tiempo: 480 min
```

**Resultado Esperado**:
- Utilización: 50-65%
- Interpretación: Balance óptimo ✅

#### Escenario C: Alta Demanda
```
λ = 0.9 clientes/min
Servicio: Uniforme [2, 5] min
Tiempo: 480 min
```

**Resultado Esperado**:
- Utilización: >85%
- Interpretación: Servidor saturado, largas colas

### Procedimiento

1. Ejecuta cada escenario en el simulador
2. Anota la "Utilización del Servidor (%)"
3. Compara resultados:

| Escenario | λ | Utilización | Tiempo Espera Prom. | Conclusión |
|-----------|---|-------------|---------------------|------------|
| A | 0.3 | ~35% | <1 min | Subutilizado |
| B | 0.5 | ~58% | 2-3 min | **Óptimo** ✅ |
| C | 0.9 | ~87% | >8 min | Sobrecargado |

---

## 🎯 Ejemplo 3: Impacto del Número de Servidores

### Pregunta de Investigación
¿Cuántos servidores necesita el hotel para mantener un tiempo de espera promedio < 3 minutos con λ = 1.2 clientes/min?

### Experimentos

#### Experimento 1: 1 Servidor
```json
{
  "numDesks": 1,
  "customerArrivalRate": 1.2,
  "serviceMin": 2,
  "serviceMax": 5,
  "simulationTime": 480
}
```

**Resultados Esperados**:
- Tiempo espera promedio: ~15 minutos ❌
- Utilización: >95%
- Conclusión: Insuficiente

#### Experimento 2: 2 Servidores
```json
{
  "numDesks": 2,
  "customerArrivalRate": 1.2,
  "serviceMin": 2,
  "serviceMax": 5,
  "simulationTime": 480
}
```

**Resultados Esperados**:
- Tiempo espera promedio: ~5 minutos ⚠️
- Utilización: 60-70%
- Conclusión: Mejorado pero aún alto

#### Experimento 3: 3 Servidores
```json
{
  "numDesks": 3,
  "customerArrivalRate": 1.2,
  "serviceMin": 2,
  "serviceMax": 5,
  "simulationTime": 480
}
```

**Resultados Esperados**:
- Tiempo espera promedio: ~2 minutos ✅
- Utilización: 40-50%
- Conclusión: **Óptimo para el objetivo**

### Conclusión del Análisis
Se necesitan **3 servidores** para cumplir el objetivo de tiempo de espera < 3 minutos.

---

## 🧪 Ejemplo 4: Reproducibilidad Científica

### Importancia
En investigación es crucial poder replicar resultados.

### Usando Semillas (Python)

```python
python Parcial.py
```

```
Número de clientes a simular: 20
Tasa de llegada (λ - lambda) [clientes/min]: 0.5
Tiempo mínimo de servicio (a) [minutos]: 2
Tiempo máximo de servicio (b) [minutos]: 5
¿Mostrar cálculos paso a paso? (s/n): n
¿Usar semilla para reproducibilidad? (s/n): s
Ingresa la semilla (número entero): 123
```

**Resultado**: Siempre obtendrás los mismos números aleatorios y por tanto los mismos resultados.

### Compartir Resultados

Si en tu investigación usaste seed=123, otros investigadores pueden verificar tus resultados usando la misma semilla.

---

## 📝 Ejemplo 5: Validación de Resultados

### Comparar Cálculos Manuales vs. Simulador

#### Paso 1: Calcular Manualmente (3 clientes)

**Datos**:
- λ = 1.0 cliente/min
- Servicio: Uniforme [1, 3] min

**Números aleatorios predefinidos**:
```
Cliente 1: U_llegada = -, U_servicio = 0.5
Cliente 2: U_llegada = 0.3, U_servicio = 0.8
Cliente 3: U_llegada = 0.7, U_servicio = 0.4
```

**Cálculos**:

Cliente 1:
- Llegada = 0
- Servicio = 1 + (3-1) × 0.5 = 2 min
- Inicio = 0
- Fin = 0 + 2 = 2 min
- Espera = 0 min
- Total = 2 min

Cliente 2:
- T_entre = -(1/1) × ln(0.3) = 1.204 min
- Llegada = 0 + 1.204 = 1.204 min
- Servicio = 1 + 2 × 0.8 = 2.6 min
- Inicio = max(1.204, 2) = 2 min
- Fin = 2 + 2.6 = 4.6 min
- Espera = 2 - 1.204 = 0.796 min
- Total = 4.6 - 1.204 = 3.396 min

Cliente 3:
- T_entre = -(1/1) × ln(0.7) = 0.357 min
- Llegada = 1.204 + 0.357 = 1.561 min
- Servicio = 1 + 2 × 0.4 = 1.8 min
- Inicio = max(1.561, 4.6) = 4.6 min
- Fin = 4.6 + 1.8 = 6.4 min
- Espera = 4.6 - 1.561 = 3.039 min
- Total = 6.4 - 1.561 = 4.839 min

**Estadísticas**:
- Tiempo espera promedio = (0 + 0.796 + 3.039) / 3 = 1.278 min
- Tiempo total promedio = (2 + 3.396 + 4.839) / 3 = 3.412 min

#### Paso 2: Verificar con Python

Modifica `Parcial.py` temporalmente para usar los números aleatorios fijos y compara resultados.

---

## 🔬 Ejemplo 6: Análisis de Sensibilidad

### Pregunta
¿Cómo afecta la variabilidad del servicio al tiempo de espera?

### Experimentos

#### Caso A: Baja Variabilidad
```
Servicio: Uniforme [3, 4] min (rango = 1 min)
λ = 0.4
```

#### Caso B: Alta Variabilidad
```
Servicio: Uniforme [1, 6] min (rango = 5 min)
λ = 0.4
```

### Procedimiento

1. Ejecuta ambos casos con el mismo λ
2. Compara tiempos de espera promedio
3. Observa desviación estándar

### Resultado Esperado

**Caso A** (baja variabilidad):
- Espera más predecible
- Menor variación entre clientes

**Caso B** (alta variabilidad):
- Espera menos predecible
- Mayor variación entre clientes
- Posibles tiempos de espera extremos

---

## 📈 Ejemplo 7: Reporte Para Toma de Decisiones

### Situación
El gerente del hotel necesita decidir si contratar más personal.

### Datos Actuales
- 2 servidores
- λ observado = 0.8 clientes/min
- Servicio: 2-5 minutos

### Simulación Actual

```json
{
  "numDesks": 2,
  "customerArrivalRate": 0.8,
  "serviceMin": 2,
  "serviceMax": 5,
  "simulationTime": 480
}
```

**Resultados**:
- Tiempo espera promedio: 4.2 min
- Utilización: 68%
- Tiempo máximo espera: 12.5 min

### Simulación Con 3 Servidores

```json
{
  "numDesks": 3,
  "customerArrivalRate": 0.8,
  "serviceMin": 2,
  "serviceMax": 5,
  "simulationTime": 480
}
```

**Resultados**:
- Tiempo espera promedio: 1.8 min
- Utilización: 45%
- Tiempo máximo espera: 6.2 min

### Recomendación

**Análisis Costo-Beneficio**:
- Mejora en espera: 4.2 → 1.8 min (57% reducción)
- Costo: +50% en personal
- Beneficio: Mejor experiencia cliente

**Decisión**: Contratar 1 servidor adicional si la satisfacción del cliente es prioritaria.

---

## 🎓 Ejemplo 8: Proyecto de Clase

### Tarea: Comparar Configuraciones

**Objetivo**: Encontrar la configuración óptima para diferentes escenarios.

**Entregables**:
1. Tabla comparativa de 5 configuraciones
2. Gráficos de tiempo de espera vs. número de servidores
3. Análisis de utilización
4. Recomendación final

**Configuraciones a Probar**:

| Config | Servidores | λ | Servicio | Tiempo |
|--------|------------|---|----------|--------|
| 1 | 1 | 0.3 | [2,5] | 480 |
| 2 | 2 | 0.6 | [2,5] | 480 |
| 3 | 3 | 0.9 | [2,5] | 480 |
| 4 | 2 | 0.5 | [1,4] | 480 |
| 5 | 2 | 0.5 | [3,6] | 480 |

**Formato de Reporte**:

```
ANÁLISIS DE CONFIGURACIONES - HOTEL OASIS
==========================================

Configuración 1:
- Servidores: 1
- λ: 0.3 clientes/min
- Resultados:
  * Tiempo espera prom: X.XX min
  * Utilización: XX%
  * Interpretación: ...

[Repetir para cada configuración]

Conclusiones:
1. La configuración óptima es...
2. El factor más importante es...
3. Recomendaciones...
```

---

## ✅ Checklist Para Uso Académico

### Antes de Ejecutar
- [ ] Definir claramente el objetivo del experimento
- [ ] Seleccionar parámetros realistas
- [ ] Decidir si usar semilla para reproducibilidad
- [ ] Preparar formato para registrar resultados

### Durante la Simulación
- [ ] Registrar todos los parámetros usados
- [ ] Anotar estadísticas clave
- [ ] Capturar pantalla de resultados (web)
- [ ] Guardar archivo de texto (Python)

### Después de Ejecutar
- [ ] Verificar que los resultados tienen sentido
- [ ] Comparar con cálculos manuales (muestra pequeña)
- [ ] Analizar tendencias y patrones
- [ ] Formular conclusiones

### Para el Reporte
- [ ] Incluir fórmulas matemáticas usadas
- [ ] Presentar tabla de resultados
- [ ] Agregar interpretación de estadísticas
- [ ] Mencionar limitaciones del modelo
- [ ] Proponer mejoras o extensiones

---

## 📞 Soporte Para Uso Académico

Si encuentras dificultades o necesitas aclaraciones:

1. Revisa la documentación completa en `METODOLOGIA.md`
2. Verifica las fórmulas en la interfaz web
3. Consulta ejemplos de cálculo en `FEATURES.md`
4. Ejecuta el simulador Python con `mostrar_calculos=True`

---

*Ejemplos de Uso Académico - Noviembre 2025*
*Simulador de Colas - Hotel Oasis de la Colina*
