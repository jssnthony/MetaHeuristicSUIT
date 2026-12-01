// -------- input parameters variables
var hsInputParameters_dimensions = 0;
var hsInputParameters_harmonyMemorySize = 0;
var hsInputParameters_acceptanceRate = 0;
var hsInputParameters_adjustmentRate = 0;
var hsInputParameters_bechmarkFunction = '';
var hsInputParameters_searchRangeMin = 0.00;
var hsInputParameters_searchRangeMax = 0.00;
var hsInputParamteres_algorithmSelected = '';
var hsInputParameters_iterations = 0;
var hsInputParameters_testsRuns = 0;

// -------- input paramteres FORM ID
const attributesFormElement_dimensions = 'attributes-form-dimensions';
const attributesFormElement_buttons_dimensions = '#dimensionsButtons button';
const attributesFormElement_harmonyMemorySize = 'attributes-form-harmony-memory-size';
const attributesFormElement_acceptanceRate = 'attributes-form-acceptance-rate';
const attributesFormElement_adjustmentRate = 'attributes-form-adjustment-rate';
const updateAttributesButton = 'update-attributes-button';

// -------- input parameters info panel ID
const attributesInfoElement_dimensions = 'info-attributes-dimensions';
const attributesInfoElement_harmonyMemorySize = 'info-attributes-harmony-memory-size';
const attributesInfoElement_acceptanceRate = 'info-attributes-acceptance-rate';
const attributesInfoElement_adjustmentRate = 'info-attributes-adjustment-rate';

const attributesInfoElement_benchmarkFunction = 'info-attributes-benchmark-function';
const attributesInfoElement_searchRangeMin = 'info-attributes-search-range-min';
const attributesInfoElement_searchRangeMax = 'info-attributes-search-range-max';

const attributesInfoElement_algorithmSelected = 'info-attributes-algorithm-selected';



// --------- ITERATIONS
const iterationsFormIterations = 'iterations-form-iterations'
const iterationsFormTestsRuns = 'iterations-form-tests-runs'
const updateIterationsButton = 'update-iterations-button';

// -------- ITERATIONS INFO PANEL

const attributesInfoElement_iterations = 'info-attributes-iterations';
const attributesInfoElement_testsRuns = 'info-attributes-tests-runs';

// -------- RESULTS CONTAINER
const resultsContainerElement = 'results-table';

// -------- ACTIONS

const ACTION_INPUT_ELEMENT = 'input';
const ACTION_CLICK_ELEMENT = 'click';
const btnWizzardHome = "btn-wizzard-home"
const btnWizzardAttributes = "btn-wizzard-attributes"
const btnWizzardBenchmarkFunctions= "btn-wizzard-benchmark-functions"
const btnWizzardAlgorithm = "btn-wizzard-algorithm"
const btnWizzardIterations = "btn-wizzard-iterations"
const btnWizzardResults = "btn-wizzard-results"
const DISPLAY_HIDE = 'none';
const DISPLAY_SHOW = '';
const CLASS_ACTIVE = 'active';
const btnExecutionButton = 'update-execution-button'

// ------- VIEWS 

const WIZZARD_VIEW_HOME = new WizzardView('home', 'view-home');
const WIZZARD_VIEW_ATTRIBUTES = new WizzardView('attributes', 'view-attributes');
const WIZZARD_VIEW_BECHMARK_FUNCTIONS = new WizzardView('bechmark-functions', 'view-benchmark-functions');
const WIZZARD_VIEW_ALGORITHM = new WizzardView('algorithm', 'view-algorithm');
const WIZZARD_VIEW_ITERATIONS = new WizzardView('iterations', 'view-iterations');
const WIZZARD_VIEW_RESULTS = new WizzardView('results', 'view-results');
