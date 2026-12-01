/**
 * Switch between views based on wizzard view sent
 * @param {WizzardView} viewToEnable 
 */
function wizzardActivation(viewToEnable){
    wizzardHideAll();

    document.getElementById(viewToEnable.selector).style.display = DISPLAY_SHOW;
}

function wizzardHideAll(){
    document.getElementById(WIZZARD_VIEW_HOME.selector).style.display = DISPLAY_HIDE;
    document.getElementById(WIZZARD_VIEW_ATTRIBUTES.selector).style.display = DISPLAY_HIDE;
    document.getElementById(WIZZARD_VIEW_BECHMARK_FUNCTIONS.selector).style.display = DISPLAY_HIDE;
    document.getElementById(WIZZARD_VIEW_ALGORITHM.selector).style.display = DISPLAY_HIDE;
    document.getElementById(WIZZARD_VIEW_ITERATIONS.selector).style.display = DISPLAY_HIDE;
    document.getElementById(WIZZARD_VIEW_RESULTS.selector).style.display = DISPLAY_HIDE;

    document.getElementById(btnWizzardHome).classList.remove(CLASS_ACTIVE);
    document.getElementById(btnWizzardAttributes).classList.remove(CLASS_ACTIVE);
    document.getElementById(btnWizzardBenchmarkFunctions).classList.remove(CLASS_ACTIVE);
    document.getElementById(btnWizzardAlgorithm).classList.remove(CLASS_ACTIVE);
    document.getElementById(btnWizzardIterations).classList.remove(CLASS_ACTIVE);
    document.getElementById(btnWizzardResults).classList.remove(CLASS_ACTIVE);
}

function wizzardEnableHomeView(){
    wizzardActivation('home');
    document.getElementById(WIZZARD_VIEW_HOME.selector).style.display = DISPLAY_SHOW;
    document.getElementById(WIZZARD_VIEW_HOME.selector).classList.add(CLASS_ACTIVE);
}

function wizzardEnableAttributesView(){
    document.getElementById(attributesView).style.display = DISPLAY_SHOW;
    document.getElementById(btnWizzardAttributes).classList.add(CLASS_ACTIVE);
}

function wizzardEnableBenchmarkFunctionsView(){
    document.getElementById(benchmarkFunctionsView).style.display = DISPLAY_SHOW;
    document.getElementById(btnWizzardBenchmarkFunctions).classList.add(CLASS_ACTIVE);
}

function wizzardEnableAlgorithmView(){
    document.getElementById(algorithmView).style.display = DISPLAY_SHOW;
    document.getElementById(btnWizzardAlgorithm).classList.add(CLASS_ACTIVE);
}

function wizzardEnableIterationView(){
    document.getElementById(iterationView).style.display = DISPLAY_SHOW;
    document.getElementById(btnWizzardIterations).classList.add(CLASS_ACTIVE);
}

function wizzardEnableResultsView(){
    document.getElementById(resultsView).style.display = DISPLAY_SHOW;
    document.getElementById(btnWizzardResults).classList.add(CLASS_ACTIVE);
}

document.getElementById(btnWizzardHome).addEventListener(ACTION_CLICK_ELEMENT, () => {
    wizzardActivation(WIZZARD_VIEW_HOME);
});

document.getElementById(btnWizzardAttributes).addEventListener(ACTION_CLICK_ELEMENT, () => {
    wizzardActivation(WIZZARD_VIEW_ATTRIBUTES);
});

document.getElementById(btnWizzardBenchmarkFunctions).addEventListener(ACTION_CLICK_ELEMENT, () => {
    wizzardActivation(WIZZARD_VIEW_BECHMARK_FUNCTIONS);
});

document.getElementById(btnWizzardAlgorithm).addEventListener(ACTION_CLICK_ELEMENT, () => {
    wizzardActivation(WIZZARD_VIEW_ALGORITHM);
});

document.getElementById(btnWizzardIterations).addEventListener(ACTION_CLICK_ELEMENT, () => {
    wizzardActivation(WIZZARD_VIEW_ITERATIONS);
});

document.getElementById(btnWizzardResults).addEventListener(ACTION_CLICK_ELEMENT, () => {
    wizzardActivation(WIZZARD_VIEW_RESULTS);
});