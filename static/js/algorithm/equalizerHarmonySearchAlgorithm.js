// Nueva propuesta: Equalizer Harmony Search Algorithm (EHSA)
// --------------------------------------------------------------

  function equalizerAdjustment(value, min, max, strength = 0.1) {
    const midpoint = (max + min) / 2;
    const range = (max - min) / 2;
    const normalized = (value - midpoint) / range;
    const adjusted = normalized * strength;
    return value - adjusted * range; 
  }
  
  function equalizerHarmonySearchAlgorithm_HarmonyGenerations(harmonyMemory) {
    let newHarmony = [];
    for (let dim = 0; dim < hsInputParameters_dimensions; dim++) {
      if (Math.random() >= hsInputParameters_acceptanceRate) {
        newHarmony[dim] =
          hsInputParameters_searchRangeMin +
          (hsInputParameters_searchRangeMax - hsInputParameters_searchRangeMin) * Math.random();
      } else {
        newHarmony[dim] =
          harmonyMemory[Math.floor(harmonyMemory.length * Math.random())][dim];
  
        if (Math.random() <= hsInputParameters_adjustmentRate) {
          newHarmony[dim] = equalizerAdjustment(
            newHarmony[dim],
            hsInputParameters_searchRangeMin,
            hsInputParameters_searchRangeMax,
            0.2 
          );
        }
      }
    }
    return newHarmony;
  }
  
  function equalizerHarmonySearch(testNumber) {
    var hsa_globalMin = 10000;
    var convergenceResults = [];
    let harmonyMemory = SHARED_FirstHarmonyGeneration(hsInputParameters_harmonyMemorySize,
      hsInputParameters_dimensions, hsInputParameters_searchRangeMin, hsInputParameters_searchRangeMax
    );
    hsa_globalMin = SHARED_updateGlobalMin(hsa_globalMin, harmonyMemory);
  
    let last_hsa_globalMin = hsa_globalMin;
    convergenceResults.push([1, last_hsa_globalMin]);

    for (let attempt = 0; attempt < hsInputParameters_iterations; attempt++) {
      const newHarmony = equalizerHarmonySearchAlgorithm_HarmonyGenerations(harmonyMemory);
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
  