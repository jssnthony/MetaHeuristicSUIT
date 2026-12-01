
function computePotentiometerIntensity(
  harmonyVector,
  bestHarmonyVector,
  lowerBounds,
  upperBounds,
  weight,
  responseExponent
) {
  if (!Array.isArray(harmonyVector)) {
    throw new Error("harmonyVector must be an array.");
  }

  if (!Array.isArray(bestHarmonyVector)) {
    throw new Error("bestHarmonyVector must be an array.");
  }

  const dimensionCount = harmonyVector.length;

  if (dimensionCount === 0) {
    throw new Error("harmonyVector must not be empty.");
  }

  if (weight < 0 || weight > 1) {
    throw new Error("weight must be in the range [0, 1].");
  }

  if (responseExponent <= 0) {
    throw new Error("responseExponent must be greater than 0.");
  }

  const midpointVector = [];

  for (let dimensionIndex = 0; dimensionIndex < dimensionCount; dimensionIndex++) {
    const lowerBound = lowerBounds;
    const upperBound = upperBounds;

    if (upperBound <= lowerBound) {
      throw new Error(
        `Invalid bounds at dimension ${dimensionIndex}: upperBound must be greater than lowerBound.`
      );
    }

    midpointVector.push((lowerBound + upperBound) / 2);
  }

  let searchSpaceDiagonalSquared = 0;

  for (let dimensionIndex = 0; dimensionIndex < dimensionCount; dimensionIndex++) {
    const searchRange = upperBounds - lowerBounds;
    searchSpaceDiagonalSquared += searchRange * searchRange;
  }

  const maximumDistanceBetweenSolutions = Math.sqrt(searchSpaceDiagonalSquared);

  if (maximumDistanceBetweenSolutions === 0) {
    throw new Error("maximumDistanceBetweenSolutions cannot be zero.");
  }

  const maximumDistanceFromCenter = maximumDistanceBetweenSolutions / 2;

  if (maximumDistanceFromCenter === 0) {
    throw new Error("maximumDistanceFromCenter cannot be zero.");
  }

  let distanceToBestHarmonySquared = 0;
  let distanceToSearchCenterSquared = 0;

  for (let dimensionIndex = 0; dimensionIndex < dimensionCount; dimensionIndex++) {
    const differenceFromBestHarmony =
      harmonyVector[dimensionIndex] - bestHarmonyVector[dimensionIndex];

    const differenceFromSearchCenter =
      harmonyVector[dimensionIndex] - midpointVector[dimensionIndex];

    distanceToBestHarmonySquared += differenceFromBestHarmony * differenceFromBestHarmony;
    distanceToSearchCenterSquared += differenceFromSearchCenter * differenceFromSearchCenter;
  }

  const distanceToBestHarmony = Math.sqrt(distanceToBestHarmonySquared);
  const distanceToSearchCenter = Math.sqrt(distanceToSearchCenterSquared);

  const distanceFromBestHarmonyScore =
    distanceToBestHarmony / maximumDistanceBetweenSolutions;

  const distanceFromSearchCenterScore =
    distanceToSearchCenter / maximumDistanceFromCenter;

  const boundedDistanceFromBestHarmonyScore = Math.min(
    1,
    Math.max(0, distanceFromBestHarmonyScore)
  );

  const boundedDistanceFromSearchCenterScore = Math.min(
    1,
    Math.max(0, distanceFromSearchCenterScore)
  );

  const baseIntensity =
    (1 - weight) * boundedDistanceFromBestHarmonyScore +
    weight * (1 - boundedDistanceFromSearchCenterScore);

  const potentiometerIntensity = Math.pow(baseIntensity, responseExponent);

  return potentiometerIntensity;
}


function PO_harmonySearchAlgorithm_HarmonyGenerations(harmonyMemory) {
  const zeroTolerance = 1e-3;
  const hmcrDeltaMax = 0.30;
  const stepAmplifyMax = 2.0;

  const harmonyMemoryEvaluatedValues_pre = harmonyMemory.map(harmony =>
    BENCHMARK_FUNCTIONS.evaluate(hsInputParameters_bechmarkFunction, harmony)
  );
  const bestIdx_pre = harmonyMemoryEvaluatedValues_pre.indexOf(Math.min(...harmonyMemoryEvaluatedValues_pre));
  const bestVec = harmonyMemory[bestIdx_pre];

  const intensity = computePotentiometerIntensity(bestVec, bestVec, hsInputParameters_searchRangeMin
    , hsInputParameters_searchRangeMax, 1, 1
  );

  console.log(intensity);
  const baseHMCR = hsInputParameters_acceptanceRate;
  const hmcrEffective = Math.max(0, Math.min(1, baseHMCR - hmcrDeltaMax * intensity));
  const stepAmplify = 1 + (stepAmplifyMax - 1) * intensity;

  let newHarmony = [];
  for (let dim = 0; dim < hsInputParameters_dimensions; dim++) {
    if (Math.random() >= hmcrEffective) {
      newHarmony[dim] =
        hsInputParameters_searchRangeMin +
        (hsInputParameters_searchRangeMax - hsInputParameters_searchRangeMin) * Math.random();
    } else {
      newHarmony[dim] =
        harmonyMemory[Math.floor(harmonyMemory.length * Math.random())][dim];

      if (Math.random() <= hsInputParameters_adjustmentRate) {
        const baseStep =
          (hsInputParameters_searchRangeMax - hsInputParameters_searchRangeMin) *
          hsInputParameters_adjustmentRate;

        const adjustment = baseStep * stepAmplify;
        newHarmony[dim] += adjustment * (Math.random() - 0.5);

        newHarmony[dim] = Math.max(
          hsInputParameters_searchRangeMin,
          Math.min(hsInputParameters_searchRangeMax, newHarmony[dim])
        );
      }
    }
  }
  return newHarmony;
}

function harmonySearchInsityController(testNumber) {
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
    const newHarmony = PO_harmonySearchAlgorithm_HarmonyGenerations(harmonyMemory);
    const newHarmonyValue = BENCHMARK_FUNCTIONS.evaluate(hsInputParameters_bechmarkFunction, newHarmony);

    const harmonyMemoryEvaluatedValues = harmonyMemory.map(harmony =>
      BENCHMARK_FUNCTIONS.evaluate(hsInputParameters_bechmarkFunction, harmony)
    );

    const worstIndex = harmonyMemoryEvaluatedValues.indexOf(Math.max(...harmonyMemoryEvaluatedValues));

    hsa_globalMin = SHARED_updateGlobalMin(hsa_globalMin, harmonyMemory);
    if (last_hsa_globalMin != hsa_globalMin) {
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
