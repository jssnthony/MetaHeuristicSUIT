//----------------    DIMENSIONS   -------------------

document.querySelectorAll(attributesFormElement_buttons_dimensions).forEach(btn => {
    btn.addEventListener(ACTION_CLICK_ELEMENT, () => {
        updateDimensions(btn.dataset.value);
    });
});

document.getElementById(attributesFormElement_dimensions).addEventListener(ACTION_INPUT_ELEMENT, function(event) {
    updateDimensions(event.target.value);
});

//----------------    HARMONY MEMORY SIZE   -------------------

document.getElementById(attributesFormElement_harmonyMemorySize).addEventListener(ACTION_INPUT_ELEMENT, function(event) {
    updateHarmonyMemorySize(event.target.value);
});

//----------------    ACCEPTANCE RATE   -------------------

document.getElementById(attributesFormElement_acceptanceRate).addEventListener(ACTION_INPUT_ELEMENT, function(event) {
    updateAcceptanceRate(event.target.value);
});

//----------------    ADJUSTMENT RATE   -------------------

document.getElementById(attributesFormElement_adjustmentRate).addEventListener(ACTION_INPUT_ELEMENT, function(event) {
    updateAdjustmentRate(event.target.value);
});

//----------------    UPDATE Attributes BUTTON   -------------------

document.getElementById(updateAttributesButton).addEventListener(ACTION_CLICK_ELEMENT, function(){
    updateDimensions(document.getElementById(attributesFormElement_dimensions).value);
    updateHarmonyMemorySize(document.getElementById(attributesFormElement_harmonyMemorySize).value);
    updateAcceptanceRate(document.getElementById(attributesFormElement_acceptanceRate).value);
    updateAdjustmentRate(document.getElementById(attributesFormElement_adjustmentRate).value);
});

//-----------------    BENCHMARK FUNCTIONS

document.querySelectorAll('.benchmark-card').forEach(card => {
    card.addEventListener(ACTION_CLICK_ELEMENT, () => {
      document.querySelectorAll('.benchmark-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
  
      const selectedFunction = card.dataset.func;
  
      updateBenchmarkFunction(selectedFunction);
      updateSearchRange(BENCHMARK_FUNCTIONS[selectedFunction].range[0], BENCHMARK_FUNCTIONS[selectedFunction].range[1]);
    });
  });



//-------------------      ALGORITHMS

document.querySelectorAll('.algorithm-card').forEach(card => {
    card.addEventListener(ACTION_CLICK_ELEMENT, () => {
      document.querySelectorAll('.algorithm-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
  
      const selectedAlgorithm = card.dataset.func;
  
      updateAlgorithmSelected(selectedAlgorithm);
    });
  });


  //----------------    UPDATE Iterations BUTTON   -------------------

document.getElementById(updateIterationsButton).addEventListener(ACTION_CLICK_ELEMENT, function(){
    updateIterationsNumber(document.getElementById(iterationsFormIterations).value);
    updateTestRunsNumber(document.getElementById(iterationsFormTestsRuns).value);
});

