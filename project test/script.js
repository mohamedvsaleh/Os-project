


let processes = [];
let quantum = 0;


const elements = {};

//1. UI NAVIGATION & CONTROLS MODULE
function setupUINavigation() {
    elements.resetBtn.addEventListener('click', handleReset);
    elements.replyBtn.addEventListener('click', navigateToStart);
}

function navigateToTable() {
    elements.initialInputDiv.classList.add('hidden');
    elements.processTableContainer.classList.remove('hidden');
}

function navigateToStart() {
    elements.outputSection.classList.remove('active');
    setTimeout(() => {
        elements.outputSection.classList.add('hidden');
        elements.inputSection.classList.remove('hidden');

        setTimeout(() => {
            elements.inputSection.classList.add('active');
            elements.processTableContainer.classList.add('hidden');
            elements.initialInputDiv.classList.remove('hidden');
            clearForm();
        }, 50);
    }, 400);
}

function navigateToResults() {
    elements.inputSection.classList.remove('active');
    setTimeout(() => {
        elements.inputSection.classList.add('hidden');
        elements.outputSection.classList.remove('hidden');
        setTimeout(() => {
            elements.outputSection.classList.add('active');
        }, 50);
    }, 400);
}

function clearForm() {
    elements.numProcessesInput.value = '';
    elements.timeQuantumInput.value = '';
    elements.processTbody.innerHTML = '';
    elements.processTableContainer.classList.add('hidden');
}

function handleReset() {
    processes = [];
    quantum = 0;
    clearForm();
    elements.initialInputDiv.classList.remove('hidden');
    alert('✅ Form Reset Successfully');
}


// 2. DATA VALIDATION & INPUT HANDLING MODULE

function setupDataHandlers() {
    elements.generateTableBtn.addEventListener('click', handleGenerateTable);
    elements.processForm.addEventListener('submit', handleProcessSubmit);
}

function handleGenerateTable() {
    const numProcesses = parseInt(elements.numProcessesInput.value);
    const timeQuantum = parseInt(elements.timeQuantumInput.value);

    if (isNaN(numProcesses) || numProcesses < 1 || numProcesses > 10) {
        alert('❌ Please enter a valid number of processes (1-10)');
        return;
    }

    if (isNaN(timeQuantum) || timeQuantum < 1) {
        alert('❌ Please enter a valid time quantum (> 0)');
        return;
    }

    quantum = timeQuantum;
    generateTableRows(numProcesses);
    navigateToTable();
}

function generateTableRows(num) {
    elements.processTbody.innerHTML = '';
    for (let i = 0; i < num; i++) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>P${i + 1}</td>
            <td><input type="number" class="at-input" placeholder="0" min="0" required></td>
            <td><input type="number" class="bt-input" placeholder="1" min="1" required></td>
        `;
        elements.processTbody.appendChild(tr);
    }
}

function handleProcessSubmit(e) {
    e.preventDefault();
    processes = [];

    const rows = elements.processTbody.querySelectorAll('tr');
    let isValid = true;
    let errorCount = 0;

    rows.forEach((row, index) => {
        const pid = `P${index + 1}`;
        const at = parseInt(row.querySelector('.at-input').value);
        const bt = parseInt(row.querySelector('.bt-input').value);

        let rowValid = true;

      
        if (isNaN(at) || at < 0) {
            rowValid = false;
            errorCount++;
        }

        if (isNaN(bt) || bt <= 0) {
            rowValid = false;
            errorCount++;
        }

        if (!rowValid) {
            row.style.background = 'rgba(239, 68, 68, 0.2)';
            isValid = false;
        } else {
            row.style.background = 'transparent';
            processes.push({ id: pid, at, bt });
        }
    });

    if (!isValid) {
        let errors = [];
        if (errorCount > 0) errors.push('Invalid values detected (see highlighted rows)');
        alert('❌ ' + errors.join(' | '));
        return;
    }

    processes.sort((a, b) => a.at - b.at);
    runSimulations();
}


// 3. TEST CASE MANAGEMENT MODULE


function setupTestCaseHandlers() {
    elements.loadNormalCase.addEventListener('click', () => loadTestCase('normal'));
    elements.loadBehaviorCase.addEventListener('click', () => loadTestCase('behavior'));
    elements.loadInvalidCase.addEventListener('click', () => loadTestCase('invalid'));
}

function loadTestCase(type) {
    clearForm();

    if (type === 'normal') {
        elements.numProcessesInput.value = '3';
        elements.timeQuantumInput.value = '2';
        setTimeout(() => {
            handleGenerateTable();
            setTimeout(() => {
                const rows = elements.processTbody.querySelectorAll('tr');
              
                rows[0].querySelector('.at-input').value = '0';
                rows[0].querySelector('.bt-input').value = '5';

            
                rows[1].querySelector('.at-input').value = '1';
                rows[1].querySelector('.bt-input').value = '3';

            
                rows[2].querySelector('.at-input').value = '2';
                rows[2].querySelector('.bt-input').value = '8';
            }, 200);
        }, 100);
    } else if (type === 'behavior') {
        elements.numProcessesInput.value = '4';
        elements.timeQuantumInput.value = '3';
        setTimeout(() => {
            handleGenerateTable();
            setTimeout(() => {
                const rows = elements.processTbody.querySelectorAll('tr');
                
                rows[0].querySelector('.at-input').value = '0';
                rows[0].querySelector('.bt-input').value = '6';

               
                rows[1].querySelector('.at-input').value = '0';
                rows[1].querySelector('.bt-input').value = '4';

                
                rows[2].querySelector('.at-input').value = '3';
                rows[2].querySelector('.bt-input').value = '2';

                
                rows[3].querySelector('.at-input').value = '10';
                rows[3].querySelector('.bt-input').value = '1';
            }, 200);
        }, 100);
    } else if (type === 'invalid') {
        elements.numProcessesInput.value = '3';
        elements.timeQuantumInput.value = '2';
        setTimeout(() => {
            handleGenerateTable();
            setTimeout(() => {
                const rows = elements.processTbody.querySelectorAll('tr');
                
                rows[0].querySelector('.at-input').value = '0';
                rows[0].querySelector('.bt-input').value = '5';

                
                rows[1].querySelector('.at-input').value = '-1';
                rows[1].querySelector('.bt-input').value = '3';

                
                rows[2].querySelector('.at-input').value = '2';
                rows[2].querySelector('.bt-input').value = '0';
            }, 200);
        }, 100);
    }
}


// 4. ROUND ROBIN ALGORITHM MODULE


function runRoundRobin(procs, q) {
    procs.sort((a, b) => a.at - b.at);
    let time = 0;
    let completed = 0;
    let queue = [];
    let gantt = [];

    const n = procs.length;
    const result = procs.map(p => ({
        ...p,
        remBt: p.bt,
        startTime: -1,
        ct: 0,
        tat: 0,
        wt: 0,
        rt: 0
    }));

    let i = 0;

    while (completed < n) {
        while (i < n && result[i].at <= time) {
            queue.push(result[i]);
            i++;
        }

        if (queue.length === 0) {
            let nextArrival = result[i].at;
            gantt.push({ id: 'Idle', start: time, end: nextArrival });
            time = nextArrival;
            continue;
        }

        const current = queue.shift();
        const executeTime = Math.min(q, current.remBt);

        if (current.startTime === -1) {
            current.startTime = time;
            current.rt = time - current.at;
        }

        gantt.push({ id: current.id, start: time, end: time + executeTime });
        time += executeTime;
        current.remBt -= executeTime;

        while (i < n && result[i].at <= time) {
            queue.push(result[i]);
            i++;
        }

        if (current.remBt > 0) {
            queue.push(current);
        } else {
            current.ct = time;
            current.tat = current.ct - current.at;
            current.wt = current.tat - current.bt;
            completed++;
        }
    }

    

    return { processes: result, gantt:gantt };
}


// 5. SRTF ALGORITHM MODULE

function runSRTF(procs) {
    procs.sort((a, b) => a.at - b.at);
    let time = 0;
    let completed = 0;
    let gantt = [];

    const n = procs.length;
    const result = procs.map(p => ({
        ...p,
        remBt: p.bt,
        startTime: -1,
        ct: 0,
        tat: 0,
        wt: 0,
        rt: 0
    }));

    let current = null;
    let lastTime = 0;

    while (completed < n) {
        let minRemBt = Infinity;
        let nextProcess = null;

        for (let i = 0; i < n; i++) {
            if (result[i].at <= time && result[i].remBt > 0 && result[i].remBt < minRemBt) {
                minRemBt = result[i].remBt;
                nextProcess = result[i];
            }
        }

        if (nextProcess === null) {
            if (current) {
                gantt.push({ id: current.id, start: lastTime, end: time });
                current = null;
            }
            let nextArrival = Infinity;
            for (let i = 0; i < n; i++) {
                if (result[i].remBt > 0 && result[i].at < nextArrival) {
                    nextArrival = result[i].at;
                }
            }
            if (nextArrival === Infinity) break;
            if (time < nextArrival) {
                gantt.push({ id: 'Idle', start: time, end: nextArrival });
            }
            time = nextArrival;
            lastTime = time;
            continue;
        }

        if (current !== nextProcess) {
            if (current) {
                gantt.push({ id: current.id, start: lastTime, end: time });
            }
            current = nextProcess;
            lastTime = time;
            if (current.startTime === -1) {
                current.startTime = time;
                current.rt = time - current.at;
            }
        }

        current.remBt--;
        time++;

        if (current.remBt === 0) {
            current.ct = time;
            current.tat = current.ct - current.at;
            current.wt = current.tat - current.bt;
            completed++;
            gantt.push({ id: current.id, start: lastTime, end: time });
            current = null;
        }
    }

    if (current) {
        gantt.push({ id: current.id, start: lastTime, end: time });
    }

    

   
    gantt = mergeGantt(gantt);

    return { processes: result, gantt };
}


// 6. GANTT CHART RENDERING MODULE

function mergeGantt(gantt) {
    if (gantt.length === 0) return [];
    const merged = [{ ...gantt[0] }];
    for (let i = 1; i < gantt.length; i++) {
        const last = merged[merged.length - 1];
        if (last.id === gantt[i].id) {
            last.end = gantt[i].end;
        } else {
            merged.push({ ...gantt[i] });
        }
    }
    return merged;
}

function renderGanttChart(ganttDiv, ganttData) {
    ganttDiv.innerHTML = '';
    ganttData.forEach((block, index) => {
        const div = document.createElement('div');
        div.className = 'gantt-block';
        div.style.flex = block.end - block.start;

        const isIdle = block.id === 'Idle';

        div.innerHTML = `
            <div class="gantt-pid ${isIdle ? 'gantt-idle' : ''}">${block.id}</div>
            ${index === 0 ? `<div class="gantt-time start-time">${block.start}</div>` : ''}
            <div class="gantt-time end-time">${block.end}</div>
        `;
        ganttDiv.appendChild(div);
    });
}


// 7. RESULTS DISPLAY & METRICS MODULE

function renderResultsTableAndMetrics(prefix, data) {
    const tbody = document.getElementById(`${prefix}-tbody`);
    const averagesDiv = document.getElementById(`${prefix}-averages`);

    tbody.innerHTML = '';
    let totalTAT = 0, totalWT = 0, totalRT = 0;

    // Sort by ID for clean table presentation
    data.processes.sort((a, b) => {
        if (a.id < b.id) return -1;
        if (a.id > b.id) return 1;
        return 0;
    });

    data.processes.forEach(p => {
        totalTAT += p.tat;
        totalWT += p.wt;
        totalRT += p.rt;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.id}</td>
            <td>${p.at}</td>
            <td>${p.bt}</td>
            <td>${p.wt}</td>
            <td>${p.tat}</td>
            <td>${p.rt}</td>
        `;
        tbody.appendChild(tr);
    });

    const n = data.processes.length;
    averagesDiv.innerHTML = `
        <div class="avg-box">
            <div class="avg-label">Avg Turn Around Time (ATAT)</div>
            <div class="avg-value">${(totalTAT / n).toFixed(2)}</div>
        </div>
        <div class="avg-box">
            <div class="avg-label">Avg Waiting Time (AWT)</div>
            <div class="avg-value">${(totalWT / n).toFixed(2)}</div>
        </div>
        <div class="avg-box">
            <div class="avg-label">Avg Response Time (ART)</div>
            <div class="avg-value">${(totalRT / n).toFixed(2)}</div>
        </div>
    `;
}


function renderResults(prefix, data) {
    renderResultsTableAndMetrics(prefix, data);
    const ganttDiv = document.getElementById(`${prefix}-gantt`);
    renderGanttChart(ganttDiv, data.gantt);
}


// 8. SYSTEM INTEGRATION & COORDINATOR MODULE

function runSimulations() {
   
    const procs1 = processes.map(p => ({ ...p }));
    const procs2 = processes.map(p => ({ ...p }));


    const rrResult = runRoundRobin(procs1, quantum);
    const srtfResult = runSRTF(procs2);

    // Render logic
    renderResults('rr', rrResult);
    renderResults('srtf', srtfResult);

   
    navigateToResults();
}



document.addEventListener('DOMContentLoaded', () => {
   
    elements.numProcessesInput = document.getElementById('num-processes');
    elements.timeQuantumInput = document.getElementById('time-quantum');
    elements.generateTableBtn = document.getElementById('generate-table-btn');
    elements.initialInputDiv = document.getElementById('initial-input');
    elements.processTableContainer = document.getElementById('process-table-container');
    elements.processTbody = document.getElementById('process-tbody');
    elements.processForm = document.getElementById('process-form');
    elements.resetBtn = document.getElementById('reset-btn');
    elements.replyBtn = document.getElementById('reply-btn');
    elements.inputSection = document.getElementById('input-section');
    elements.outputSection = document.getElementById('output-section');

    elements.loadNormalCase = document.getElementById('load-normal-case');
    elements.loadBehaviorCase = document.getElementById('load-behavior-case');
    elements.loadInvalidCase = document.getElementById('load-invalid-case');


    setupUINavigation();
    setupDataHandlers();
    setupTestCaseHandlers();
});