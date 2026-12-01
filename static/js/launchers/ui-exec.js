/**
 * Validates that all parameters were filled, 
 * return a true if valid, false if any is null, empty or invalid like -1
 * @returns boolean
 */
function validateEmptyParameters() {
    const isValidDimensions = hsInputParameters_dimensions > 0;
    const isValidMemorySize = hsInputParameters_harmonyMemorySize > 0;
    const isValidAcceptanceRate = hsInputParameters_acceptanceRate > 0;
    const isValidAdjustmentRate = hsInputParameters_adjustmentRate > 0;
    const isValidBenchmarkFunction = hsInputParameters_bechmarkFunction.trim() !== '';
    const isValidRange = hsInputParameters_searchRangeMin < hsInputParameters_searchRangeMax;
    const isValidAlgorithmSelected = hsInputParamteres_algorithmSelected.trim() !== '';
    const isValidIterations = hsInputParameters_iterations > 0;
    const isValidTestRuns = hsInputParameters_testsRuns > 0;

    return (
        isValidDimensions &&
        isValidMemorySize &&
        isValidAcceptanceRate &&
        isValidAdjustmentRate &&
        isValidBenchmarkFunction &&
        isValidRange &&
        isValidAlgorithmSelected &&
        isValidIterations &&
        isValidTestRuns
    );
}

function executeAlgorithm(){

    if(!validateEmptyParameters()){
        alert('no valido');
        return 0;
    }

    wizzardActivation(WIZZARD_VIEW_RESULTS);
    clearResultsRows();
    
    for(currentIteration = 0; currentIteration<hsInputParameters_testsRuns; currentIteration++){
        let result = {};
        result.executionTimer = -1;
        switch(hsInputParamteres_algorithmSelected){
            case 'HS Original':
                var start = performance.now();
                result = harmonySearch(currentIteration);
                var end = performance.now();
                var elapsed = end - start;
                result.executionTimer = parseFloat(elapsed.toFixed(4)) + ' ms';
                break;
            case 'Equilizer Harmony Search':
                var start = performance.now();
                result = equalizerHarmonySearch(currentIteration);
                var end = performance.now();
                var elapsed = end - start;
                result.executionTimer = parseFloat(elapsed.toFixed(4)) + ' ms';
                break;
            case 'HS Intensity Controller':
                var start = performance.now();
                result = harmonySearchInsityController(currentIteration);
                var end = performance.now();
                var elapsed = end - start;
                result.executionTimer = parseFloat(elapsed.toFixed(4)) + ' ms';
                break;
            case 'Octaves Reductor HS Technique':
                var start = performance.now();
                result = OctavesReductor_HarmonySearch_Start(currentIteration);
                var end = performance.now();
                var elapsed = end - start;
                result.executionTimer = parseFloat(elapsed.toFixed(4)) + ' ms';
                break;
        }
        
        addResultRow(result.testNumber,
            result.best, 
            result.localMin,
            result.globalMin,
            result.average,
            result.std_dev,
            result.finalHarmony,
            result.executionTimer,
            result.convergenceResults
        );
    }
}

function clearResultsRows(){
    const resultsContainer = document.getElementById(resultsContainerElement);
    resultsContainer.innerHTML = '';
}

function addResultRow(index, best, localMin, globalMin, average, stdDev, finalHarmonyArray, executionTimer, convergenceResults) {
    const headerRow = document.createElement('div');
    headerRow.innerHTML = GET_HTML_ResultsHeaderHarmony();

    const row = document.createElement('div');
    row.classList.add('results-row');
    row.innerHTML = `
        <div class="results-cell test-id">${index+1}</div>
        <div class="results-cell">${best}</div>
        <div class="results-cell">${localMin}</div>
    `;

    const headerMetaheuristicRow = document.createElement('div');
    headerMetaheuristicRow.innerHTML = GET_HTML_ResultsHeaderMetaheuristic();
    
    const rowMetaheuristicStats = document.createElement('div');
    rowMetaheuristicStats.classList.add('results-row');
    rowMetaheuristicStats.innerHTML = `
        <div class="results-cell">${globalMin}</div>
        <div class="results-cell">${average}</div>
        <div class="results-cell">${stdDev}</div>
    `;

    const headerPerformanceRow = document.createElement('div');
    headerPerformanceRow.innerHTML = GET_HTML_ResultsPerformance();
    
    const rowMPerformanceResults = document.createElement('div');
    rowMPerformanceResults.classList.add('results-row');
    rowMPerformanceResults.innerHTML = `
        <div class="results-cell">${executionTimer}</div>
        <div class="results-cell"></div>
        <div class="results-cell"></div>
    `;

    const extra = document.createElement('div');
    extra.classList.add('results-extra');
    extra.innerHTML = `
        <label>Final Harmony:</label>
        <div>${finalHarmonyArray.join(', ')}</div>

        <label>Convergence Array:</label>
        <div>${convergenceResults.join(', ').replaceAll(',', '<br />')}</div>

        <label>Convergence Graph:</label>
        <canvas id="convergence-canvas-${index}"></canvas>
    `;


    const container = document.getElementById('results-table');
    container.appendChild(headerRow);
    container.appendChild(row);
    container.appendChild(headerMetaheuristicRow);
    container.appendChild(rowMetaheuristicStats);
    container.appendChild(headerPerformanceRow);
    container.appendChild(rowMPerformanceResults);
    container.appendChild(extra);

    // Aquí puedes renderizar tu gráfica en el canvas con ID `convergence-canvas-${index}`
}

//--------------- Start Execution
document.getElementById(btnExecutionButton).addEventListener(ACTION_CLICK_ELEMENT, function(){
    executeAlgorithm();
});