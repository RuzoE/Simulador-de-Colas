/**
 * Script del cliente para interactuar con el simulador
 */

// Estado global
let simulationRunning = false;
let allClients = [];
let currentPage = 1;
const clientsPerPage = 15;
let simulationData = null;

// Elementos del DOM
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const numDesksInput = document.getElementById('numDesks');
const arrivalRateInput = document.getElementById('arrivalRate');
const simulationTimeInput = document.getElementById('simulationTime');
const serviceMinInput = document.getElementById('serviceMin');
const serviceMaxInput = document.getElementById('serviceMax');

// Event Listeners
startBtn.addEventListener('click', startSimulation);
resetBtn.addEventListener('click', resetSimulation);

/**
 * Inicia la simulación
 */
async function startSimulation() {
    const numDesks = parseInt(numDesksInput.value);
    const customerArrivalRate = parseFloat(arrivalRateInput.value);
    const simulationTime = parseInt(simulationTimeInput.value);
    const serviceMin = parseFloat(serviceMinInput.value);
    const serviceMax = parseFloat(serviceMaxInput.value);

    // Validar inputs
    if (numDesks < 1 || customerArrivalRate <= 0 || simulationTime < 10) {
        alert('Por favor, ingresa valores válidos');
        return;
    }

    if (serviceMin >= serviceMax) {
        alert('El tiempo mínimo de servicio debe ser menor que el máximo');
        return;
    }

    startBtn.disabled = true;
    startBtn.textContent = '⏳ Ejecutando...';
    simulationRunning = true;

    try {
        console.log('Iniciando simulación con parámetros:', {numDesks, customerArrivalRate, simulationTime, serviceMin, serviceMax});

        const response = await fetch('/api/simulator/start', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                numDesks,
                customerArrivalRate,
                simulationTime,
                serviceMin,
                serviceMax
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Error: ${errorText}`);
        }

        const data = await response.json();
        console.log('Datos recibidos:', data);
        
        updateUI(data.status);

        // Esperar un poco para que el servidor procese los datos
        await sleep(500);

        // Cargar tabla detallada
        console.log('Cargando tabla detallada de clientes...');
        await loadDetailedTable();

        // Renderizar fórmulas MathJax
        if (window.MathJax) {
            MathJax.typeset();
        }

        // Mostrar mensaje de completado
        startBtn.innerHTML = '✅ Completada';
        await sleep(2000);
        startBtn.textContent = 'Iniciar Simulación';
        startBtn.disabled = false;

    } catch (error) {
        console.error('Error completo:', error);
        alert('Error al ejecutar la simulación: ' + error.message);
        startBtn.textContent = 'Iniciar Simulación';
        startBtn.disabled = false;
    }

    simulationRunning = false;
}

/**
 * Reinicia la simulación
 */
async function resetSimulation() {
    try {
        const response = await fetch('/api/simulator/reset', {
            method: 'POST'
        });

        if (!response.ok) {
            throw new Error('Error al reiniciar');
        }

        const data = await response.json();
        updateUI(data.status);
        startBtn.disabled = false;
        startBtn.textContent = 'Iniciar Simulación';

    } catch (error) {
        console.error('Error:', error);
        alert('Error al reiniciar: ' + error.message);
    }
}

/**
 * Actualiza la interfaz de usuario
 */
function updateUI(status) {
    // Actualizar tiempo
    document.getElementById('currentTime').textContent = 
        parseFloat(status.currentTime).toFixed(2) + ' min';

    // Actualizar estado del hotel
    const hotelStatus = status.hotelStatus;
    document.getElementById('queueLength').textContent = 
        hotelStatus.queueLength;

    // Contar escritorios ocupados
    const busyDesks = hotelStatus.desks.filter(d => d.isBusy).length;
    document.getElementById('busyDesks').textContent = 
        busyDesks + ' / ' + hotelStatus.numDesks;

    // Actualizar estadísticas
    const stats = status.statistics;
    document.getElementById('avgWaitTime').textContent = stats.averageWaitingTime;
    document.getElementById('avgServiceTime').textContent = stats.averageServiceTime;
    document.getElementById('avgTotalTime').textContent = stats.averageTotalTime;
    document.getElementById('maxWaitTime').textContent = stats.maxWaitingTime;
    document.getElementById('minWaitTime').textContent = stats.minWaitingTime;
    document.getElementById('totalServed').textContent = stats.totalCustomersServed;
    
    // Actualizar utilización del servidor
    if (status.serverUtilization !== undefined) {
        document.getElementById('serverUtilization').textContent = status.serverUtilization;
    }

    // Actualizar visualización de escritorios
    updateDesksVisualization(hotelStatus.desks);

    // Actualizar cola de espera
    updateQueueVisualization(hotelStatus.queueLength);
}

/**
 * Actualiza la visualización de escritorios
 */
function updateDesksVisualization(desks) {
    const container = document.getElementById('desksContainer');
    container.innerHTML = '';

    desks.forEach(desk => {
        const deskCard = document.createElement('div');
        deskCard.className = `desk-card ${desk.isBusy ? 'busy' : 'free'}`;

        const title = document.createElement('h4');
        title.textContent = `Escritorio ${desk.id}`;

        const status = document.createElement('div');
        status.className = `desk-status ${desk.isBusy ? 'busy' : 'free'}`;
        status.textContent = desk.isBusy ? '🔴 Ocupado' : '🟢 Disponible';

        if (desk.isBusy && desk.customerId !== null) {
            const customerInfo = document.createElement('div');
            customerInfo.className = 'customer-info';
            customerInfo.textContent = `Cliente #${desk.customerId}`;
            deskCard.appendChild(customerInfo);
        }

        deskCard.appendChild(title);
        deskCard.appendChild(status);
        container.appendChild(deskCard);
    });
}

/**
 * Actualiza la visualización de la cola
 */
function updateQueueVisualization(queueLength) {
    const container = document.getElementById('queueVisualization');
    container.innerHTML = '';

    if (queueLength === 0) {
        container.innerHTML = `
            <div class="queue-empty">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 11l3 3L22 4"></path>
                    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
                </svg>
                <p>Sin clientes en espera</p>
                <small>Todos los clientes han sido atendidos</small>
            </div>
        `;
    } else {
        // Crear contenedor con número de clientes
        const headerDiv = document.createElement('div');
        headerDiv.className = 'queue-header';
        
        const displayLength = Math.min(queueLength, 15);
        const remaining = Math.max(0, queueLength - 15);
        
        headerDiv.innerHTML = `
            <h3>👥 Clientes en Cola: <span class="queue-count">${queueLength}</span></h3>
            ${remaining > 0 ? `<p class="queue-subtitle">Mostrando primeros 15 clientes (${remaining} más en cola)</p>` : ''}
        `;
        container.appendChild(headerDiv);

        // Crear contenedor de clientes (máximo 15)
        const customersContainer = document.createElement('div');
        customersContainer.className = 'queue-customers-grid';
        
        for (let i = 1; i <= displayLength; i++) {
            const customerDiv = document.createElement('div');
            customerDiv.className = 'queue-customer-card';
            customerDiv.innerHTML = `
                <div class="customer-avatar">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                </div>
                <div class="customer-info">
                    <div class="customer-number">#${i}</div>
                    <div class="customer-label">En espera</div>
                </div>
            `;
            customersContainer.appendChild(customerDiv);
        }
        
        container.appendChild(customersContainer);
        
        // Mostrar indicador de clientes adicionales
        if (remaining > 0) {
            const moreDiv = document.createElement('div');
            moreDiv.className = 'queue-more-indicator';
            moreDiv.innerHTML = `
                <div class="more-customers">
                    <span class="more-icon">⋯</span>
                    <span class="more-text">+${remaining} clientes más esperando</span>
                </div>
            `;
            container.appendChild(moreDiv);
        }
    }
}

/**
 * Carga la tabla detallada de clientes
 */
async function loadDetailedTable() {
    try {
        const response = await fetch('/api/simulator/clients');
        if (!response.ok) {
            console.error('Error en respuesta:', response.status);
            return;
        }

        const data = await response.json();
        allClients = data.clients;
        
        console.log('Clientes recibidos:', allClients.length);
        
        if (!allClients || allClients.length === 0) {
            const tbody = document.getElementById('clientsTableBody');
            tbody.innerHTML = '<tr><td colspan="7" class="no-data">Sin datos disponibles. Ejecuta una simulación primero.</td></tr>';
            document.getElementById('paginationControls').style.display = 'none';
            return;
        }

        currentPage = 1;
        renderTablePage();
        renderPaginationControls();

    } catch (error) {
        console.error('Error al cargar tabla:', error);
        const tbody = document.getElementById('clientsTableBody');
        tbody.innerHTML = '<tr><td colspan="7" class="no-data">Error al cargar datos: ' + error.message + '</td></tr>';
    }
}

/**
 * Renderiza una página de la tabla
 */
function renderTablePage() {
    const tbody = document.getElementById('clientsTableBody');
    tbody.innerHTML = '';

    const startIndex = (currentPage - 1) * clientsPerPage;
    const endIndex = Math.min(startIndex + clientsPerPage, allClients.length);
    const clientsToShow = allClients.slice(startIndex, endIndex);

    clientsToShow.forEach(client => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>#${client.id}</strong></td>
            <td>${client.arrivalTime} min</td>
            <td>${client.serviceStartTime} min</td>
            <td><span class="badge badge-service">${client.serviceDuration} min</span></td>
            <td>${client.serviceEndTime} min</td>
            <td><span class="badge badge-wait">${client.waitingTime} min</span></td>
            <td><span class="badge badge-total">${client.totalTime} min</span></td>
        `;
        tbody.appendChild(row);
    });

    console.log(`Mostrando clientes ${startIndex + 1} a ${endIndex} de ${allClients.length}`);
}

/**
 * Renderiza los controles de paginación
 */
function renderPaginationControls() {
    const container = document.getElementById('paginationControls');
    const totalPages = Math.ceil(allClients.length / clientsPerPage);

    if (totalPages <= 1) {
        container.style.display = 'none';
        return;
    }

    container.style.display = 'flex';
    container.innerHTML = '';

    // Información de página
    const pageInfo = document.createElement('div');
    pageInfo.className = 'pagination-info';
    pageInfo.innerHTML = `
        <span>Página <strong>${currentPage}</strong> de <strong>${totalPages}</strong></span>
        <span class="separator">|</span>
        <span>Total: <strong>${allClients.length}</strong> clientes</span>
    `;
    container.appendChild(pageInfo);

    // Controles de navegación
    const controls = document.createElement('div');
    controls.className = 'pagination-buttons';

    // Botón Primera Página
    const firstBtn = document.createElement('button');
    firstBtn.className = 'pagination-btn';
    firstBtn.innerHTML = '⏮️ Primera';
    firstBtn.disabled = currentPage === 1;
    firstBtn.onclick = () => goToPage(1);
    controls.appendChild(firstBtn);

    // Botón Anterior
    const prevBtn = document.createElement('button');
    prevBtn.className = 'pagination-btn';
    prevBtn.innerHTML = '◀️ Anterior';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => goToPage(currentPage - 1);
    controls.appendChild(prevBtn);

    // Números de página
    const pageNumbersDiv = document.createElement('div');
    pageNumbersDiv.className = 'page-numbers';
    
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (startPage > 1) {
        const firstPageBtn = createPageButton(1);
        pageNumbersDiv.appendChild(firstPageBtn);
        if (startPage > 2) {
            const dots = document.createElement('span');
            dots.textContent = '...';
            dots.className = 'page-dots';
            pageNumbersDiv.appendChild(dots);
        }
    }

    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = createPageButton(i);
        pageNumbersDiv.appendChild(pageBtn);
    }

    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            const dots = document.createElement('span');
            dots.textContent = '...';
            dots.className = 'page-dots';
            pageNumbersDiv.appendChild(dots);
        }
        const lastPageBtn = createPageButton(totalPages);
        pageNumbersDiv.appendChild(lastPageBtn);
    }

    controls.appendChild(pageNumbersDiv);

    // Botón Siguiente
    const nextBtn = document.createElement('button');
    nextBtn.className = 'pagination-btn';
    nextBtn.innerHTML = 'Siguiente ▶️';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => goToPage(currentPage + 1);
    controls.appendChild(nextBtn);

    // Botón Última Página
    const lastBtn = document.createElement('button');
    lastBtn.className = 'pagination-btn';
    lastBtn.innerHTML = 'Última ⏭️';
    lastBtn.disabled = currentPage === totalPages;
    lastBtn.onclick = () => goToPage(totalPages);
    controls.appendChild(lastBtn);

    container.appendChild(controls);
}

/**
 * Crea un botón de número de página
 */
function createPageButton(pageNum) {
    const btn = document.createElement('button');
    btn.className = 'page-number-btn';
    if (pageNum === currentPage) {
        btn.classList.add('active');
    }
    btn.textContent = pageNum;
    btn.onclick = () => goToPage(pageNum);
    return btn;
}

/**
 * Navega a una página específica
 */
function goToPage(pageNum) {
    currentPage = pageNum;
    renderTablePage();
    renderPaginationControls();
    
    // Scroll suave a la tabla
    document.getElementById('clientsTable').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'nearest' 
    });
}

/**
 * Función auxiliar para dormir
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Cargar estado inicial
window.addEventListener('load', async () => {
    try {
        const response = await fetch('/api/simulator/status');
        const data = await response.json();
        updateUI(data);
    } catch (error) {
        console.error('Error al cargar estado inicial:', error);
    }
});
