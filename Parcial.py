"""
Simulador de Colas - Hotel Oasis de la Colina
Versión Python para consola

Modelo: FIFO (First In, First Out) con un solo servidor
Llegadas: Distribución Exponencial
Servicio: Distribución Uniforme

Autor: Proyecto de Simulación
Fecha: Noviembre 2025
"""

import math
import random
from typing import List, Dict, Tuple


class Cliente:
    """Representa un cliente en el sistema de colas"""
    
    def __init__(self, id: int, tiempo_llegada: float):
        self.id = id
        self.tiempo_llegada = tiempo_llegada
        self.tiempo_inicio_servicio = 0.0
        self.tiempo_fin_servicio = 0.0
        self.tiempo_servicio = 0.0
        self.tiempo_espera = 0.0
        self.tiempo_total = 0.0


def generar_tiempo_llegada(lamda: float, u: float) -> float:
    """
    Genera tiempo entre llegadas con distribución exponencial
    
    Fórmula: T = -λ * ln(U)
    
    Args:
        lamda: Tasa de llegada (lambda)
        u: Número aleatorio uniforme [0,1]
    
    Returns:
        Tiempo entre llegadas
    """
    return -(1 / lamda) * math.log(u)


def generar_tiempo_servicio(a: float, b: float, u: float) -> float:
    """
    Genera tiempo de servicio con distribución uniforme
    
    Fórmula: S = a + (b - a) * U
    
    Args:
        a: Límite inferior
        b: Límite superior
        u: Número aleatorio uniforme [0,1]
    
    Returns:
        Tiempo de servicio
    """
    return a + (b - a) * u


def sim_cafeteria(
    num_clientes: int,
    lamda: float,
    a: float,
    b: float,
    mostrar_calculos: bool = True,
    seed: int = None
) -> Tuple[List[Cliente], Dict[str, float]]:
    """
    Simula el sistema de colas de la cafetería del hotel
    
    Args:
        num_clientes: Número de clientes a simular
        lamda: Tasa de llegada (lambda)
        a: Tiempo mínimo de servicio
        b: Tiempo máximo de servicio
        mostrar_calculos: Si mostrar el procedimiento paso a paso
        seed: Semilla para generación de números aleatorios
    
    Returns:
        Tupla con lista de clientes y diccionario de estadísticas
    """
    
    if seed is not None:
        random.seed(seed)
    
    clientes = []
    tiempo_actual = 0.0
    tiempo_fin_servicio_anterior = 0.0
    
    print("\n" + "="*80)
    print("SIMULACIÓN DE COLAS - HOTEL OASIS DE LA COLINA")
    print("="*80)
    print(f"\nParámetros:")
    print(f"  - Número de clientes: {num_clientes}")
    print(f"  - Tasa de llegada (λ): {lamda} clientes/minuto")
    print(f"  - Tiempo de servicio: Uniforme[{a}, {b}] minutos")
    print("="*80)
    
    for i in range(num_clientes):
        cliente = Cliente(i + 1, 0.0)
        
        # Generar número aleatorio para tiempo entre llegadas
        u_llegada = random.random()
        
        if i == 0:
            # Primer cliente llega en tiempo 0
            cliente.tiempo_llegada = 0.0
            tiempo_actual = 0.0
        else:
            # Calcular tiempo entre llegadas
            tiempo_entre_llegadas = generar_tiempo_llegada(lamda, u_llegada)
            tiempo_actual += tiempo_entre_llegadas
            cliente.tiempo_llegada = tiempo_actual
        
        # Generar número aleatorio para tiempo de servicio
        u_servicio = random.random()
        cliente.tiempo_servicio = generar_tiempo_servicio(a, b, u_servicio)
        
        # Determinar tiempo de inicio de servicio
        if i == 0:
            cliente.tiempo_inicio_servicio = cliente.tiempo_llegada
        else:
            cliente.tiempo_inicio_servicio = max(
                cliente.tiempo_llegada,
                tiempo_fin_servicio_anterior
            )
        
        # Calcular tiempo de fin de servicio
        cliente.tiempo_fin_servicio = cliente.tiempo_inicio_servicio + cliente.tiempo_servicio
        tiempo_fin_servicio_anterior = cliente.tiempo_fin_servicio
        
        # Calcular métricas del cliente
        cliente.tiempo_espera = cliente.tiempo_inicio_servicio - cliente.tiempo_llegada
        cliente.tiempo_total = cliente.tiempo_fin_servicio - cliente.tiempo_llegada
        
        clientes.append(cliente)
        
        # Mostrar cálculos paso a paso
        if mostrar_calculos:
            print(f"\n--- Cliente {cliente.id} ---")
            if i > 0:
                print(f"  U_llegada = {u_llegada:.4f}")
                print(f"  Tiempo entre llegadas = -1/{lamda} * ln({u_llegada:.4f}) = {tiempo_entre_llegadas:.2f} min")
            print(f"  Tiempo de llegada = {cliente.tiempo_llegada:.2f} min")
            print(f"  U_servicio = {u_servicio:.4f}")
            print(f"  Tiempo de servicio = {a} + ({b}-{a}) * {u_servicio:.4f} = {cliente.tiempo_servicio:.2f} min")
            print(f"  Inicio servicio = max({cliente.tiempo_llegada:.2f}, {tiempo_fin_servicio_anterior-cliente.tiempo_servicio:.2f}) = {cliente.tiempo_inicio_servicio:.2f} min")
            print(f"  Fin servicio = {cliente.tiempo_inicio_servicio:.2f} + {cliente.tiempo_servicio:.2f} = {cliente.tiempo_fin_servicio:.2f} min")
            print(f"  Tiempo espera = {cliente.tiempo_inicio_servicio:.2f} - {cliente.tiempo_llegada:.2f} = {cliente.tiempo_espera:.2f} min")
            print(f"  Tiempo total = {cliente.tiempo_fin_servicio:.2f} - {cliente.tiempo_llegada:.2f} = {cliente.tiempo_total:.2f} min")
    
    # Calcular estadísticas
    tiempo_espera_promedio = sum(c.tiempo_espera for c in clientes) / num_clientes
    tiempo_servicio_promedio = sum(c.tiempo_servicio for c in clientes) / num_clientes
    tiempo_total_promedio = sum(c.tiempo_total for c in clientes) / num_clientes
    tiempo_espera_maximo = max(c.tiempo_espera for c in clientes)
    tiempo_espera_minimo = min(c.tiempo_espera for c in clientes)
    
    # Calcular utilización del servidor
    tiempo_simulacion = clientes[-1].tiempo_fin_servicio
    tiempo_servicio_total = sum(c.tiempo_servicio for c in clientes)
    utilizacion = (tiempo_servicio_total / tiempo_simulacion) * 100
    
    estadisticas = {
        'tiempo_espera_promedio': tiempo_espera_promedio,
        'tiempo_servicio_promedio': tiempo_servicio_promedio,
        'tiempo_total_promedio': tiempo_total_promedio,
        'tiempo_espera_maximo': tiempo_espera_maximo,
        'tiempo_espera_minimo': tiempo_espera_minimo,
        'utilizacion_servidor': utilizacion,
        'tiempo_simulacion': tiempo_simulacion
    }
    
    return clientes, estadisticas


def mostrar_tabla(clientes: List[Cliente]) -> None:
    """Muestra la tabla de resultados"""
    
    print("\n" + "="*120)
    print("TABLA DE RESULTADOS")
    print("="*120)
    print(f"{'Cliente':<10} {'Llegada':<12} {'Inicio Serv':<15} {'Tiempo Serv':<15} "
          f"{'Fin Serv':<12} {'Espera':<10} {'Total':<10}")
    print("-"*120)
    
    for c in clientes:
        print(f"{c.id:<10} {c.tiempo_llegada:<12.2f} {c.tiempo_inicio_servicio:<15.2f} "
              f"{c.tiempo_servicio:<15.2f} {c.tiempo_fin_servicio:<12.2f} "
              f"{c.tiempo_espera:<10.2f} {c.tiempo_total:<10.2f}")
    
    print("="*120)


def mostrar_estadisticas(stats: Dict[str, float]) -> None:
    """Muestra las estadísticas finales"""
    
    print("\n" + "="*80)
    print("ESTADÍSTICAS FINALES")
    print("="*80)
    print(f"  Tiempo promedio de espera:     {stats['tiempo_espera_promedio']:.2f} minutos")
    print(f"  Tiempo promedio de servicio:   {stats['tiempo_servicio_promedio']:.2f} minutos")
    print(f"  Tiempo total promedio:         {stats['tiempo_total_promedio']:.2f} minutos")
    print(f"  Tiempo máximo de espera:       {stats['tiempo_espera_maximo']:.2f} minutos")
    print(f"  Tiempo mínimo de espera:       {stats['tiempo_espera_minimo']:.2f} minutos")
    print(f"  Utilización del servidor:      {stats['utilizacion_servidor']:.2f}%")
    print(f"  Tiempo total de simulación:    {stats['tiempo_simulacion']:.2f} minutos")
    print("="*80)


def mostrar_formulas() -> None:
    """Muestra las fórmulas utilizadas"""
    
    print("\n" + "="*80)
    print("FÓRMULAS UTILIZADAS")
    print("="*80)
    print("\n1. Distribución Exponencial (Llegadas):")
    print("   T = -(1/λ) * ln(U)")
    print("   donde:")
    print("     T = Tiempo entre llegadas")
    print("     λ = Tasa de llegada (lambda)")
    print("     U = Número aleatorio uniforme [0,1]")
    
    print("\n2. Distribución Uniforme (Servicio):")
    print("   S = a + (b - a) * U")
    print("   donde:")
    print("     S = Tiempo de servicio")
    print("     a = Límite inferior")
    print("     b = Límite superior")
    print("     U = Número aleatorio uniforme [0,1]")
    
    print("\n3. Utilización del Servidor:")
    print("   ρ = (Tiempo Total de Servicio / Tiempo de Simulación) * 100%")
    print("="*80)


def main():
    """Función principal"""
    
    print("\n╔════════════════════════════════════════════════════════════╗")
    print("║  SIMULADOR DE COLAS - HOTEL OASIS DE LA COLINA           ║")
    print("║  Versión Python - Consola                                 ║")
    print("╚════════════════════════════════════════════════════════════╝")
    
    # Mostrar fórmulas
    mostrar_formulas()
    
    # Solicitar parámetros al usuario
    print("\n" + "="*80)
    print("INGRESO DE PARÁMETROS")
    print("="*80)
    
    try:
        num_clientes = int(input("\nNúmero de clientes a simular: "))
        lamda = float(input("Tasa de llegada (λ - lambda) [clientes/min]: "))
        a = float(input("Tiempo mínimo de servicio (a) [minutos]: "))
        b = float(input("Tiempo máximo de servicio (b) [minutos]: "))
        
        mostrar_calc = input("\n¿Mostrar cálculos paso a paso? (s/n): ").lower() == 's'
        usar_seed = input("¿Usar semilla para reproducibilidad? (s/n): ").lower() == 's'
        
        seed = None
        if usar_seed:
            seed = int(input("Ingresa la semilla (número entero): "))
        
        # Ejecutar simulación
        clientes, estadisticas = sim_cafeteria(
            num_clientes, 
            lamda, 
            a, 
            b, 
            mostrar_calculos=mostrar_calc,
            seed=seed
        )
        
        # Mostrar resultados
        mostrar_tabla(clientes)
        mostrar_estadisticas(estadisticas)
        
        # Preguntar si guardar resultados
        guardar = input("\n¿Deseas guardar los resultados en un archivo? (s/n): ").lower() == 's'
        
        if guardar:
            nombre_archivo = input("Nombre del archivo (sin extensión): ")
            with open(f"{nombre_archivo}.txt", "w", encoding="utf-8") as f:
                f.write("SIMULACIÓN DE COLAS - HOTEL OASIS DE LA COLINA\n")
                f.write("="*80 + "\n\n")
                f.write(f"Parámetros:\n")
                f.write(f"  - Número de clientes: {num_clientes}\n")
                f.write(f"  - Tasa de llegada (λ): {lamda}\n")
                f.write(f"  - Tiempo de servicio: Uniforme[{a}, {b}]\n\n")
                
                f.write("RESULTADOS:\n")
                f.write("-"*80 + "\n")
                for c in clientes:
                    f.write(f"Cliente {c.id}: Llegada={c.tiempo_llegada:.2f}, "
                           f"Espera={c.tiempo_espera:.2f}, Total={c.tiempo_total:.2f}\n")
                
                f.write("\nESTADÍSTICAS:\n")
                f.write(f"  Tiempo promedio de espera: {estadisticas['tiempo_espera_promedio']:.2f} min\n")
                f.write(f"  Utilización del servidor: {estadisticas['utilizacion_servidor']:.2f}%\n")
            
            print(f"\n✓ Resultados guardados en '{nombre_archivo}.txt'")
        
        print("\n¡Simulación completada exitosamente!")
        
    except ValueError as e:
        print(f"\n✗ Error: Valor inválido. {e}")
    except Exception as e:
        print(f"\n✗ Error inesperado: {e}")


if __name__ == "__main__":
    main()
