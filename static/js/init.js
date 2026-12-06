//Init values for the parameters

GLOBAL_DIMENSIONS = 20;
GLOBAL_HARMONY_MEMORY_SIZE = 20;
GLOBAL_ACCEPTANCE_RATE = 0.95;
GLOBAL_ADJUSTMENT_RATE = 0.7;

GLOBAL_BENCHMARK_FUNCTION = 'sphere';
GLOBAL_ALGORITHM_SELECTED = 'originalHarmonySearch';

GLOBAL_ITERATIONS = 300;
GLOBAL_TESTS_RUNS = 30;


function applyInitialValuesToInputParameters() {
    // Set initial values to the input parameters
    updateDimensions(GLOBAL_DIMENSIONS);
    updateHarmonyMemorySize(GLOBAL_HARMONY_MEMORY_SIZE);
    updateAcceptanceRate(GLOBAL_ACCEPTANCE_RATE);
    updateAdjustmentRate(GLOBAL_ADJUSTMENT_RATE);
    updateBenchmarkFunction(GLOBAL_BENCHMARK_FUNCTION);
    
    updateAlgorithmSelected(GLOBAL_ALGORITHM_SELECTED);
    updateBenchmarkFunction(GLOBAL_BENCHMARK_FUNCTION);
    updateSearchRange(BENCHMARK_FUNCTIONS[GLOBAL_BENCHMARK_FUNCTION].range[0], BENCHMARK_FUNCTIONS[GLOBAL_BENCHMARK_FUNCTION].range[1]);
    updateIterationsNumber(GLOBAL_ITERATIONS);
    updateTestRunsNumber(GLOBAL_TESTS_RUNS);
}

applyInitialValuesToInputParameters();