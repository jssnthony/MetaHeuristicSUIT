

// La primera generacion de armonias debe ser igual para 
// cualquier propuesta y el original

function SHARED_FirstHarmonyGeneration(
    harmonyMemorySize, 
    totalDimensions, 
    searchRangeMin, 
    searchRangeMax) {

    const memory = [];

    for (let i = 0; i < harmonyMemorySize; i++) {
      let harmonyVector = [];
      
        for (let dim = 0; dim < totalDimensions; dim++) {
            harmonyVector[dim] = SHARED_GenerationMethods.generate(
                SHARED_GenerationMethodsEnum.randomGeneration, {searchRangeMin, searchRangeMax});
        }

        memory.push(harmonyVector);
    }

    return memory;
}

// esta es una funcion compartida que sirve para calcular el minimo global, 
// el minimo local se inicializa en infinito
// ya que si se inicializa en 0, los valores del minimo global no lo tomarian en cuenta
function SHARED_updateGlobalMin(hsa_globalMin, harmonyMemory) {
    let localMin = Infinity;

    for (let vector of harmonyMemory) {
        for (let value of vector) {
            if (value > 0 && value < localMin) {
                localMin = value;
            }
        }
    }

    if (localMin === Infinity) return hsa_globalMin;
    if (hsa_globalMin == null || localMin < hsa_globalMin) return localMin;

    return hsa_globalMin;
}


//Funcion generica para generacion de armonias
function SHARED_HarmonyGenerations(harmonyMemory){
    
    let newHarmony = [];
    
    for (let dim = 0; dim < hsInputParameters_dimensions; dim++) {
        
        //Genera un valor completamente aleatorio
        if (Math.random() >= hsInputParameters_acceptanceRate) {
            newHarmony[dim] =
                hsInputParameters_searchRangeMin +
                (hsInputParameters_searchRangeMax - hsInputParameters_searchRangeMin) * Math.random();
      } else {
        //Toma un valor de la armonia
        newHarmony[dim] =
          harmonyMemory[Math.floor(harmonyMemory.length * Math.random())][dim];
  
        //Decide si al valor tomado se le hace un ligero ajustes
        if (Math.random() <= hsInputParameters_adjustmentRate) {
          let adjustment =
            (hsInputParameters_searchRangeMax - hsInputParameters_searchRangeMin) *
            hsInputParameters_adjustmentRate;
  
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


//Funcion compartida para obtener los valores como:
//Mejor Valor, Promedio y Desviacion Estandar
//Del harmony Memory actual
function SHARED_GetStatsFromHarmonyMemory(harmonyMemory) {
    const values = harmonyMemory.flat();

    const average = values.reduce((acc, val) => acc + val, 0) / values.length;

    const std_dev = Math.sqrt(
        values.reduce((acc, val) => acc + Math.pow(val - average, 2), 0) / values.length
    );

    const bestValue = Math.min(...values);

    return { bestValue, average, std_dev };
}