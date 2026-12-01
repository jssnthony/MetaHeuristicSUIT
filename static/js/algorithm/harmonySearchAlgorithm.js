  function harmonySearch(testNumber) {
    var hsa_globalMin = 10000;
    var convergenceResults = [];

    let harmonyMemory = SHARED_FirstHarmonyGeneration(hsInputParameters_harmonyMemorySize,
      hsInputParameters_dimensions, hsInputParameters_searchRangeMin, hsInputParameters_searchRangeMax
    );

    hsa_globalMin = SHARED_updateGlobalMin(hsa_globalMin, harmonyMemory);
    let last_hsa_globalMin = hsa_globalMin;
    convergenceResults.push([1, last_hsa_globalMin]);

    const totalIterations = parseInt(hsInputParameters_iterations) + 1;
    for (let attempt = 1; attempt < totalIterations; attempt++) {
      const newHarmony = SHARED_HarmonyGenerations(harmonyMemory);
      const newHarmonyValue = BENCHMARK_FUNCTIONS.evaluate(hsInputParameters_bechmarkFunction, newHarmony);
  
      const harmonyMemoryEvaluatedValues = harmonyMemory.map(harmony =>
        BENCHMARK_FUNCTIONS.evaluate(hsInputParameters_bechmarkFunction, harmony)
      );
  
      const worstIndex = harmonyMemoryEvaluatedValues.indexOf(Math.max(...harmonyMemoryEvaluatedValues));
      
      hsa_globalMin = SHARED_updateGlobalMin(hsa_globalMin, harmonyMemory);
      if(last_hsa_globalMin != hsa_globalMin){
        last_hsa_globalMin = hsa_globalMin;
        convergenceResults.push([attempt, hsa_globalMin]);
      }
        

      if (newHarmonyValue < harmonyMemoryEvaluatedValues[worstIndex]) {
        harmonyMemory[worstIndex] = newHarmony;
      }
     
    }
    
    const stats = SHARED_GetStatsFromHarmonyMemory(harmonyMemory);
    
    const finalEvaluations = harmonyMemory.map(harmony =>
      BENCHMARK_FUNCTIONS.evaluate(hsInputParameters_bechmarkFunction, harmony)
    );
    const bestValueEvaluated = Math.min(...finalEvaluations);
    const averageEvaluated = finalEvaluations.reduce((acc, val) => acc + val, 0) / finalEvaluations.length;
    const std_devEvaluated = Math.sqrt(
      finalEvaluations.reduce((acc, val) => acc + Math.pow(val - averageEvaluated, 2), 0) / finalEvaluations.length
    );
    const bestIndexEvaluated = finalEvaluations.indexOf(bestValueEvaluated);
  
    const results = new IHS_GENERIC_RESULT_OBJECT();
    results.testNumber = testNumber;
    results.best = bestValueEvaluated;
    results.localMin = SHARED_updateGlobalMin(10000, harmonyMemory);
    results.globalMin = hsa_globalMin;
    results.average = stats.average;
    results.std_dev = stats.std_dev;
    results.finalHarmony = harmonyMemory[bestIndexEvaluated]; 
    results.convergenceResults = convergenceResults;
    return results;
  }
  