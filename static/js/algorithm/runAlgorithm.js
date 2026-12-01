function runHarmonySearch(testNumber, harmonyGenerationStrategy) {
  
  //Inicializacion de parametros
  let globalMin = 10000;
  const convergenceResults = [];

  //Inicializacion de HM
  let harmonyMemory = SHARED_FirstHarmonyGeneration(
    hsInputParameters_harmonyMemorySize,
    hsInputParameters_dimensions,
    hsInputParameters_searchRangeMin,
    hsInputParameters_searchRangeMax
  );

  globalMin = SHARED_updateGlobalMin(globalMin, harmonyMemory);

  let lastGlobalMin = globalMin;
  convergenceResults.push([1, lastGlobalMin]);

  for (let attempt = 1; attempt <= hsInputParameters_iterations; attempt++) {

    //Generacion de nuevas armonias
    const newHarmony = harmonyGenerationStrategy(harmonyMemory);

    const newHarmonyValue = BENCHMARK_FUNCTIONS.evaluate(
      hsInputParameters_bechmarkFunction,
      newHarmony
    );

    const harmonyValues = harmonyMemory.map(harmony =>
      BENCHMARK_FUNCTIONS.evaluate(hsInputParameters_bechmarkFunction, harmony)
    );

    const worstIndex = harmonyValues.indexOf(Math.max(...harmonyValues));

    globalMin = SHARED_updateGlobalMin(globalMin, harmonyMemory);

    if (lastGlobalMin !== globalMin) {
      lastGlobalMin = globalMin;
      convergenceResults.push([attempt, globalMin]);
    }

    if (newHarmonyValue < harmonyValues[worstIndex]) {
      harmonyMemory[worstIndex] = newHarmony;
    }
  }

  return buildHarmonySearchResult(testNumber, harmonyMemory, globalMin, convergenceResults);
}

function buildHarmonySearchResult(testNumber, harmonyMemory, globalMin, convergenceResults) {
  const stats = SHARED_GetStatsFromHarmonyMemory(harmonyMemory);

  const finalEvaluations = harmonyMemory.map(harmony =>
    BENCHMARK_FUNCTIONS.evaluate(hsInputParameters_bechmarkFunction, harmony)
  );

  const bestValue = Math.min(...finalEvaluations);
  const bestIndex = finalEvaluations.indexOf(bestValue);

  const results = new IHS_GENERIC_RESULT_OBJECT();

  results.testNumber = testNumber;
  results.best = bestValue;
  results.localMin = SHARED_updateGlobalMin(10000, harmonyMemory);
  results.globalMin = globalMin;
  results.average = stats.average;
  results.std_dev = stats.std_dev;
  results.finalHarmony = harmonyMemory[bestIndex];
  results.convergenceResults = convergenceResults;

  return results;
}