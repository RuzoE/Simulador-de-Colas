# 🔧 Guía de Troubleshooting y Mantenimiento

## Problemas Comunes y Soluciones

### 1. Error: "Cannot find module 'express'"

**Problema:**
```
Error: Cannot find module 'express'
```

**Solución:**
```powershell
cd "c:\Users\gomez\OneDrive\Escritorio\Simulacion PROYECTO\hotel-queue-simulator"
npm install
npm install express
```

**Verificación:**
```powershell
npm list express
```

---

### 2. Puerto 3000 ya está en uso

**Problema:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Soluciones:**

**Opción 1: Cambiar el puerto**
- Edita `src/server.js`
- Cambia: `const PORT = 3000;`
- Por: `const PORT = 3001;`

**Opción 2: Liberar el puerto (Windows)**
```powershell
# Encuentra el proceso usando el puerto 3000
netstat -ano | findstr :3000

# Termina el proceso (reemplaza PID con el número encontrado)
taskkill /PID <PID> /F
```

---

### 3. El navegador no carga la página

**Problema:**
- La página no carga en `http://localhost:3000`

**Pasos de Debug:**

1. **Verifica que el servidor está ejecutándose:**
```powershell
npm start
```

2. **Verifica en otra terminal:**
```powershell
curl http://localhost:3000
```

3. **Revisa la consola del servidor** para errores

4. **Limpia la caché del navegador:**
   - Presiona: `Ctrl + Shift + Supr` (Chrome)
   - Selecciona el rango de tiempo
   - Marca "Cookies" y "Imágenes en caché"

---

### 4. Las estadísticas no se actualizan

**Problema:**
- Los números no cambian en tiempo real

**Soluciones:**

1. **Reinicia la simulación:**
   - Haz clic en "Reiniciar"
   - Luego en "Iniciar Simulación"

2. **Recarga la página:**
   - `Ctrl + F5` (recarga fuerza)

3. **Verifica la consola del navegador:**
   - `F12` → Pestaña "Console"
   - Busca errores en rojo

---

### 5. Error: "CORS policy"

**Problema:**
```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Solución:**
Este error no debería ocurrir porque el frontend y backend están en el mismo servidor. Si ocurre, el servidor no se está sirviendo correctamente.

---

### 6. Simulación muy lenta

**Problema:**
- La simulación tarda mucho tiempo

**Optimizaciones:**

1. **Reduce el tiempo de simulación:**
   - De 480 minutos a 240 minutos

2. **Reduce la tasa de llegada:**
   - De 0.5 a 0.3 clientes/min

3. **Reduce el número de escritorios:**
   - De 3 a 2 escritorios

---

### 7. Datos en cola de espera incorrectos

**Problema:**
- El número de clientes no coincide con la visualización

**Verificación:**

```javascript
// En script.js, añade debug:
console.log('Queue Length:', status.hotelStatus.queueLength);
console.log('Full Status:', status);
```

---

## Mantenimiento

### Actualización de Dependencias

```powershell
# Verifica versiones desactualizadas
npm outdated

# Actualiza todas
npm update

# Actualiza a última versión (más riesgoso)
npm install express@latest
```

### Limpiar Cache

```powershell
# Limpia node_modules
npm cache clean --force
del -r node_modules
npm install
```

### Logs y Debugging

**Habilitar logs en el servidor:**

Edita `src/server.js` y añade:

```javascript
// Añade después de app = express()
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});
```

---

## Mejora de Performance

### 1. Optimizar Cliente

**En `public/script.js`:**

```javascript
// Reducir actualizaciones de UI
let updateCounter = 0;
const UPDATE_INTERVAL = 5; // Actualizar cada 5 eventos

async function startSimulation() {
  // ... código existente ...
  if (updateCounter++ % UPDATE_INTERVAL === 0) {
    updateUI(data.status);
  }
}
```

### 2. Cachear Respuestas

**En `src/server.js`:**

```javascript
app.use((req, res, next) => {
  if (req.method === 'GET') {
    res.set('Cache-Control', 'public, max-age=60');
  }
  next();
});
```

### 3. Comprimir Respuestas

```powershell
npm install compression
```

**En `src/server.js`:**

```javascript
import compression from 'compression';

app.use(compression());
```

---

## Testing

### Test Manual

```powershell
# 1. Inicia el servidor
npm start

# 2. En otra terminal, prueba un endpoint
curl -X POST http://localhost:3000/api/simulator/start `
  -H "Content-Type: application/json" `
  -d '{\"numDesks\": 2, \"customerArrivalRate\": 0.3, \"simulationTime\": 60}'

# 3. Verifica el estado
curl http://localhost:3000/api/simulator/status

# 4. Reinicia
curl -X POST http://localhost:3000/api/simulator/reset
```

### Test del Frontend

1. Abre las Developer Tools (`F12`)
2. Pestaña "Network" - monitorea requests
3. Pestaña "Console" - revisa errores
4. Pestaña "Application" - inspecciona datos guardados

---

## Configuración Recomendada

### Para Desarrollo

```json
{
  "numDesks": 2,
  "customerArrivalRate": 0.3,
  "simulationTime": 60
}
```
Tiempo de ejecución: ~1-2 segundos

### Para Pruebas

```json
{
  "numDesks": 3,
  "customerArrivalRate": 0.5,
  "simulationTime": 240
}
```
Tiempo de ejecución: ~3-5 segundos

### Para Presentaciones

```json
{
  "numDesks": 4,
  "customerArrivalRate": 1.0,
  "simulationTime": 480
}
```
Tiempo de ejecución: ~5-10 segundos

---

## Backup y Recuperación

### Crear Backup

```powershell
# Copiar toda la carpeta del proyecto
Copy-Item -Path "c:\Users\gomez\OneDrive\Escritorio\Simulacion PROYECTO\hotel-queue-simulator" `
          -Destination "c:\Users\gomez\OneDrive\Escritorio\Simulacion PROYECTO\hotel-queue-simulator.backup" `
          -Recurse
```

### Restaurar Backup

```powershell
# Eliminar versión corrupta
Remove-Item "c:\Users\gomez\OneDrive\Escritorio\Simulacion PROYECTO\hotel-queue-simulator" -Recurse

# Restaurar desde backup
Copy-Item -Path "c:\Users\gomez\OneDrive\Escritorio\Simulacion PROYECTO\hotel-queue-simulator.backup" `
          -Destination "c:\Users\gomez\OneDrive\Escritorio\Simulacion PROYECTO\hotel-queue-simulator" `
          -Recurse
```

---

## Monitoreo y Métricas

### Información de Sistema

```powershell
# Ver uso de memoria
Get-Process node | Select-Object Name, WorkingSet

# Ver puertos en uso
netstat -ano | findstr "3000"

# Ver procesos de Node
Get-Process node
```

### Logs de Simulación

Para guardar logs de cada simulación:

**En `src/server.js`:**

```javascript
import fs from 'fs';
import path from 'path';

const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

app.post('/api/simulator/start', (req, res) => {
  const logFile = path.join(logsDir, 
    `simulation_${Date.now()}.json`);
  
  // ... código de simulación ...
  
  fs.writeFileSync(logFile, 
    JSON.stringify({
      timestamp: new Date(),
      params: req.body,
      results: simulator.getStatus()
    }, null, 2));
  
  // ... resto del código ...
});
```

---

## Checklista de Mantenimiento Mensual

- [ ] Actualizar dependencias: `npm update`
- [ ] Revisar logs de errores
- [ ] Hacer backup del proyecto
- [ ] Probar simulaciones con diferentes parámetros
- [ ] Limpiar cache: `npm cache clean --force`
- [ ] Revisar performance del servidor
- [ ] Actualizar documentación si es necesario
- [ ] Probar en diferentes navegadores

---

## Contacto y Soporte

**Para reportar problemas:**
1. Describe el error detalladamente
2. Incluye los pasos para reproducirlo
3. Adjunta logs y mensajes de error
4. Especifica tu sistema operativo y versión de Node.js

**Verificar versión:**
```powershell
node --version
npm --version
```
