function updateDimensions(value){
    hsInputParameters_dimensions = parseInt(value);
    document.getElementById(attributesFormElement_dimensions).value = hsInputParameters_dimensions;
    document.getElementById(attributesInfoElement_dimensions).innerHTML = hsInputParameters_dimensions;
}

function updateHarmonyMemorySize(value){
    hsInputParameters_harmonyMemorySize = parseInt(value);
    document.getElementById(attributesInfoElement_harmonyMemorySize).innerHTML = hsInputParameters_harmonyMemorySize;
}

function updateAcceptanceRate(value){
    hsInputParameters_acceptanceRate = parseFloat(value);
    document.getElementById(attributesInfoElement_acceptanceRate).innerHTML = value;
}

function updateAdjustmentRate(value){
    hsInputParameters_adjustmentRate = parseFloat(value);
    document.getElementById(attributesInfoElement_adjustmentRate).innerHTML = value;
}

function updateBenchmarkFunction(value){
    hsInputParameters_bechmarkFunction = value;
    document.getElementById(attributesInfoElement_benchmarkFunction).innerHTML = value;
}

function updateSearchRange(valueMin, valueMax){
    hsInputParameters_searchRangeMin = valueMin;
    hsInputParameters_searchRangeMax = valueMax;
    document.getElementById(attributesInfoElement_searchRangeMin).innerHTML = valueMin;
    document.getElementById(attributesInfoElement_searchRangeMax).innerHTML = valueMax;
}

function updateAlgorithmSelected(value){
    hsInputParamteres_algorithmSelected = value;
    document.getElementById(attributesInfoElement_algorithmSelected).innerHTML = value;
}

function updateIterationsNumber(value){
    hsInputParameters_iterations = value;
    document.getElementById(attributesInfoElement_iterations).innerHTML = value;
}

function updateTestRunsNumber(value){
    hsInputParameters_testsRuns = value;
    document.getElementById(attributesInfoElement_testsRuns).innerHTML = value;
}