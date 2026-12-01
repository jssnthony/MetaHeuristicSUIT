function GET_HTML_ResultsHeaderHarmony(){
    return `
    <div class="results-header">
        <div class="results-cell">Test</div>
        <div class="results-cell">Best Harmony</div>
        <div class="results-cell">Local minimum</div>
        
    </div>
    `;
}

function GET_HTML_ResultsHeaderMetaheuristic(){
    return `
    <div class="results-header">
        <div class="results-cell">Global minimum</div>
        <div class="results-cell">Average</div>
        <div class="results-cell">Std Dev</div>
    </div>
    `;
}

function GET_HTML_ResultsPerformance(){
    return `
    <div class="results-header">
        <div class="results-cell">Execution Time</div>
        <div class="results-cell"></div>
        <div class="results-cell"></div>
    </div>
    `;
}