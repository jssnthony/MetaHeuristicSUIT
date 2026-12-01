const AUTO_CountBenchmarkFunctions = [
    'sphere', 
    'schwefel',
    'rosenbrock',
    'step',
    'quarticWithNoise',
    'schwefel226',
    'rastrigin',
    'ackley',
    'griewank',
    'penalized1',
    'penalized2'
]

const AUTO_DIMENSIONS = [
    2
]

var results = "Benchmark, Test Number, Iterations, Harmony Memory Iteration, Dimensions, Min Search Range, Max Search Range, Adjustment Range, Harmony Memory Size, Acceptance, Best Result Static, Best Result in Harmony, Coordinates"

function startAuto(){
    //for(AUTO_BCHMARK=0; AUTO_BCHMARK<2; AUTO_BCHMARK++){
    //for(AUTO_BCHMARK=0; AUTO_BCHMARK<AUTO_CountBenchmarkFunctions.length; AUTO_BCHMARK++){
        AUTO_BCHMARK = 2;
        TESTNumber = 0;
        //Assign benchmark function name
        INPUT_PARAMETERS.benchmarkFunction = BENCHMARK_FUNCTIONS[AUTO_CountBenchmarkFunctions[AUTO_BCHMARK]].name;
        INPUT_PARAMETERS.benchmarkFunctionEvaluationType = BENCHMARK_FUNCTIONS[AUTO_CountBenchmarkFunctions[AUTO_BCHMARK]].evaluationType;
        
        INPUT_PARAMETERS.searchRange = [];
        for(CURRENT_TEST = 0; CURRENT_TEST < TOTALTESTSWANTED; CURRENT_TEST++){
            for(AUTO_DIM=0; AUTO_DIM<AUTO_DIMENSIONS.length; AUTO_DIM++){
                TESTNumber++;
    
                INPUT_PARAMETERS.searchRange = BENCHMARK_FUNCTIONS[AUTO_CountBenchmarkFunctions[AUTO_BCHMARK]].range;
    
                console.log('BNCH-'+INPUT_PARAMETERS.benchmarkFunction+'-W#DIM-'+AUTO_DIMENSIONS[AUTO_DIM]);
                
                //Assinging current dimension
                INPUT_PARAMETERS.dimensions = AUTO_DIMENSIONS[AUTO_DIM];
                
                drawFunction();
                harmonySearch(LOOPS);
                //printCanvas('Test' + TESTNumber + '-BNCH-' + INPUT_PARAMETERS.benchmarkFunction + '-DIM-' + INPUT_PARAMETERS.dimensions + '.jpg');
                clearCanvas();
                
            }
        }
        
    //}   
    console.log(BIG_RESULTS_CVS);
}