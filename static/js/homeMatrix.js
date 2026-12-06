(function () {
    const MAX_ROWS = 10, MAX_COLS = 8;
    const matrix = document.getElementById('hm-matrix');
    const label = document.getElementById('hm-label');
    let data = [], rows = 0, cols = 0, timer = null;

    const rand = () => (Math.random() * 2 - 1).toFixed(2);

    function getParams() {
        const d = parseInt(document.getElementById('attributes-form-dimensions').value) || 4;
        const h = parseInt(document.getElementById('attributes-form-harmony-memory-size').value) || 20;
        return { d, h };
    }

    function render() {
        clearTimeout(timer);
        const { d, h } = getParams();
        rows = Math.min(h, MAX_ROWS);
        cols = Math.min(d, MAX_COLS);
        label.textContent = `HM · ${h} × ${d}`;

        matrix.innerHTML = '';
        matrix.style.gridTemplateColumns = `repeat(${cols}, auto)`;
        data = [];

        for (let r = 0; r < rows; r++) {
            data[r] = [];
            for (let c = 0; c < cols; c++) {
                const cell = document.createElement('span');
                cell.className = 'hm-cell';
                cell.textContent = rand();
                data[r][c] = cell;
                matrix.appendChild(cell);
            }
        }
        // indicador de que hay más filas/columnas de las mostradas
        if (h > MAX_ROWS) {
            const dots = document.createElement('div');
            dots.className = 'hm-dots';
            dots.textContent = '···';
            matrix.appendChild(dots);
        }
        improvise();
    }

    // "Improvisa" una armonía nueva: reemplaza una fila celda por celda
    function improvise() {
        const r = Math.floor(Math.random() * rows);
        let c = 0;

        function step() {
            // si Home no está visible, pausa y reintenta luego
            if (!matrix.offsetParent) { timer = setTimeout(step, 1000); return; }

            if (c > 0) data[r][c - 1].classList.remove('active');
            if (c < cols) {
                const cell = data[r][c];
                cell.textContent = rand();
                cell.classList.add('active');
                c++;
                timer = setTimeout(step, 180);
            } else {
                timer = setTimeout(improvise, 1500);
            }
        }
        step();
    }

    document.getElementById('update-attributes-button')
        .addEventListener('click', render);
    render();
})();