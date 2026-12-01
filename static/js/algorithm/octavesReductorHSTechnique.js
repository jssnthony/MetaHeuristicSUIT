// Número de octavas en las que se divide el rango
let hsInputParameters_numOctaves = 10;

// Iteraciones necesarias antes de permitir pruning
let hsInputParameters_pruneStart = 50;

// Cada cuántas iteraciones aplicar pruning
let hsInputParameters_pruneFrequency = 25;

// Lista de octavas activas (rangos)
let activeOctaves = [];

// Inicialización de octavas según el rango original
function initializeOctaves() {
    activeOctaves = [];
    const minR = hsInputParameters_searchRangeMin;
    const maxR = hsInputParameters_searchRangeMax;

    const octaveSize = (maxR - minR) / hsInputParameters_numOctaves;

    for (let i = 0; i < hsInputParameters_numOctaves; i++) {
        const start = minR + i * octaveSize;
        const end = start + octaveSize;
        activeOctaves.push({ start, end });
    }
}

// Obtener el rango actual basado en octavas activas
function getActiveSearchBounds() {
    if (!activeOctaves || activeOctaves.length === 0) {
        return {
            minR: hsInputParameters_searchRangeMin,
            maxR: hsInputParameters_searchRangeMax
        };
    }

    const minR = Math.min(...activeOctaves.map(o => o.start));
    const maxR = Math.max(...activeOctaves.map(o => o.end));
    return { minR, maxR };
}


// Registrar en qué octava cae un valor (solo durante las iteraciones, no en la 1a gen)
function registerOctaveUsage(value) {
    for (let o of activeOctaves) {
        if (value >= o.start && value <= o.end) {
            o.usage++;
            return;
        }
    }
}

// Pruning: reducir octavas usando las mejores harmonías
function pruneOctaves(harmonyMemory) {
    // Nunca permitir menos de 2 octavas activas
    if (!activeOctaves || activeOctaves.length <= 2) return;

    // Evaluar todas las harmonías
    const evals = harmonyMemory.map(h =>
        BENCHMARK_FUNCTIONS.evaluate(hsInputParameters_bechmarkFunction, h)
    );

    // Copia ordenada de los valores de fitness
    const sorted = [...evals].sort((a, b) => a - b);

    // Tomamos el 20% mejor (puedes jugar con este porcentaje)
    const topFraction = 0.2;
    const cutoffIndex = Math.max(0, Math.floor(sorted.length * topFraction) - 1);
    const cutoffValue = sorted[cutoffIndex];

    // Filtrar las armonías "buenas"
    const goodVectors = harmonyMemory.filter((h, idx) => evals[idx] <= cutoffValue);

    // Si por alguna razón no hay buenas, no recortamos
    if (goodVectors.length === 0) return;

    const goodValues = goodVectors.flat();
    const minVal = Math.min(...goodValues);
    const maxVal = Math.max(...goodValues);

    // Buscar qué octavas contienen ese rango [minVal, maxVal]
    let minIdx = 0;
    let maxIdx = activeOctaves.length - 1;

    for (let i = 0; i < activeOctaves.length; i++) {
        const o = activeOctaves[i];
        if (minVal >= o.start && minVal <= o.end) {
            minIdx = i;
            break;
        }
    }

    for (let i = activeOctaves.length - 1; i >= 0; i--) {
        const o = activeOctaves[i];
        if (maxVal >= o.start && maxVal <= o.end) {
            maxIdx = i;
            break;
        }
    }

    // Asegurar al menos 2 octavas
    if (maxIdx - minIdx + 1 < 2) {
        if (minIdx > 0) minIdx--;
        else if (maxIdx < activeOctaves.length - 1) maxIdx++;
    }

    activeOctaves = activeOctaves.slice(minIdx, maxIdx + 1);

    console.log(
        "Pruned octaves, new bounds:",
        activeOctaves[0].start,
        activeOctaves[activeOctaves.length - 1].end
    );
}

function OC_harmonySearchAlgorithm_FirstHarmonyGeneration() {
    const memory = [];

    const bounds = getActiveSearchBounds();
    const minR = bounds.minR;
    const maxR = bounds.maxR;

    for (let i = 0; i < hsInputParameters_harmonyMemorySize; i++) {
        let harmonyVector = [];
        for (let dim = 0; dim < hsInputParameters_dimensions; dim++) {
            const v = minR + (maxR - minR) * Math.random();
            harmonyVector[dim] = v;
        }
        memory.push(harmonyVector);
    }
    return memory;
}

function OC_harmonySearchAlgorithm_HarmonyGenerations(harmonyMemory) {
    const bounds = getActiveSearchBounds();
    const minR = bounds.minR;
    const maxR = bounds.maxR;

    console.log("Active bounds:", minR, maxR);
    let newHarmony = [];

    for (let dim = 0; dim < hsInputParameters_dimensions; dim++) {
        if (Math.random() >= hsInputParameters_acceptanceRate) {
            const v = minR + (maxR - minR) * Math.random();
            newHarmony[dim] = v;
        } else {
            newHarmony[dim] =
                harmonyMemory[Math.floor(harmonyMemory.length * Math.random())][dim];

            if (Math.random() <= hsInputParameters_adjustmentRate) {
                let adjustment =
                    (maxR - minR) *
                    hsInputParameters_adjustmentRate;

                newHarmony[dim] += adjustment * (Math.random() - 0.5);

                newHarmony[dim] = Math.max(minR, Math.min(maxR, newHarmony[dim]));
            }
        }
    }

    return newHarmony;
}



function OctavesReductor_HarmonySearch_Start(testNumber) {

    // Inicializar octavas al inicio del test
    initializeOctaves();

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

        // pruning dinámico basado en memoria
        if (
            attempt > hsInputParameters_pruneStart &&
            attempt % hsInputParameters_pruneFrequency === 0
        ) {
            pruneOctaves(harmonyMemory);   // 👈 ahora le pasamos harmonyMemory
        }

        const newHarmony = OC_harmonySearchAlgorithm_HarmonyGenerations(harmonyMemory);
        const newHarmonyValue = BENCHMARK_FUNCTIONS.evaluate(
            hsInputParameters_bechmarkFunction,
            newHarmony
        );

        const harmonyMemoryEvaluatedValues = harmonyMemory.map(harmony =>
            BENCHMARK_FUNCTIONS.evaluate(hsInputParameters_bechmarkFunction, harmony)
        );

        const worstIndex =
            harmonyMemoryEvaluatedValues.indexOf(Math.max(...harmonyMemoryEvaluatedValues));

        hsa_globalMin = SHARED_updateGlobalMin(hsa_globalMin, harmonyMemory);
        if (last_hsa_globalMin !== hsa_globalMin) {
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
    const averageEvaluated =
        finalEvaluations.reduce((acc, val) => acc + val, 0) / finalEvaluations.length;

    const std_devEvaluated = Math.sqrt(
        finalEvaluations.reduce((acc, val) => acc + Math.pow(val - averageEvaluated, 2), 0) /
        finalEvaluations.length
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

