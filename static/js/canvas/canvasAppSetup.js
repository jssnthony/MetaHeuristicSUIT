// Parámetros del canvas
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const canvasAxes = document.getElementById('canvasAxes');
const ctxAxes = canvasAxes.getContext('2d');

const canvasWidth = canvas.width;
const canvasHeight = canvas.height;

// Función para mapear el valor a un color basado en el gradiente
function getColorForValue(value, minValue, maxValue) {
    const ratio = (value - minValue) / (maxValue - minValue);
    const red = Math.floor(255 * ratio);
    const blue = Math.floor(255 * (1 - ratio));
    return `rgb(${red}, 0, ${blue})`; // De rojo (alto) a azul (bajo)
}

// Dibujar la función en el canvas
function drawFunction() {
    const resolution = 100; // Mayor valor = más precisión
    const stepX = 20 / resolution; // El rango de X es de [-10, 10]
    const stepY = 20 / resolution; // El rango de Y es de [-10, 10]
    const minValue = 0;
    const maxValue = BENCHMARK_FUNCTIONS.evaluate(INPUT_PARAMETERS.benchmarkFunction, [10, -5]); // Valor máximo aproximado

    for (let i = 0; i < resolution; i++) {
        for (let j = 0; j < resolution; j++) {
            const xCoord = -10 + i * stepX;
            const yCoord = -10 + j * stepY;
            const functionValue = BENCHMARK_FUNCTIONS.evaluate(INPUT_PARAMETERS.benchmarkFunction, [xCoord, yCoord]);

            // Obtener el color para este valor
            const color = getColorForValue(functionValue, minValue, maxValue);
            ctx.fillStyle = color;

            // Dibujar un rectángulo en el canvas
            const rectWidth = canvasWidth / resolution;
            const rectHeight = canvasHeight / resolution;
            ctx.fillRect(i * rectWidth, j * rectHeight, rectWidth, rectHeight);
        }
    }
}

const xRange = INPUT_PARAMETERS.searchRange[0];
const yRange = INPUT_PARAMETERS.searchRange[1];

function mapValue(value, range, canvasSize) {
    const [min, max] = range;
    return ((value - min) / (max - min)) * canvasSize;
  }

function drawAxes() {
    ctxAxes.clearRect(0, 0, canvasWidth, canvasHeight);

    // Dibujar eje Y
    const yZero = mapValue(0, xRange, canvasWidth);  // Posición X del eje Y
    ctxAxes.beginPath();
    ctxAxes.moveTo(yZero, 0);
    ctxAxes.lineTo(yZero, canvasHeight);
    ctxAxes.strokeStyle = "black";
    ctxAxes.stroke();

    // Dibujar eje X
    const xZero = mapValue(0, yRange, canvasHeight); // Posición Y del eje X
    ctxAxes.beginPath();
    ctxAxes.moveTo(0, xZero);
    ctxAxes.lineTo(canvasWidth, xZero);
    ctxAxes.strokeStyle = "black";
    ctxAxes.stroke();
  }

  // Dibujar unidades en los ejes
  function drawUnits() {
    const xZero = mapValue(0, yRange, canvasHeight);
    const yZero = mapValue(0, xRange, canvasWidth);

    // Unidades en el eje X
    for (let x = xRange[0]; x <= xRange[1]; x++) {
      const xPos = mapValue(x, xRange, canvasWidth);
      ctxAxes.beginPath();
      ctxAxes.moveTo(xPos, xZero - 5);
      ctxAxes.lineTo(xPos, xZero + 5);
      ctxAxes.stroke();
      ctxAxes.fillText(x, xPos, xZero + 15);
    }

    // Unidades en el eje Y
    for (let y = yRange[0]; y <= yRange[1]; y++) {
      const yPos = mapValue(y, yRange, canvasHeight);
      ctxAxes.beginPath();
      ctxAxes.moveTo(yZero - 5, yPos);
      ctxAxes.lineTo(yZero + 5, yPos);
      ctxAxes.stroke();
      ctxAxes.fillText(y, yZero + 10, yPos + 5);
    }
  }
// Función para retraso
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function printCanvas(fileName) {
  const enlace = document.createElement("a");
  enlace.href = canvas.toDataURL("image/jpeg", 1.0); // Convertir a JPG con calidad máxima
  enlace.download = fileName; // Nombre del archivo
  enlace.click(); // Simular el clic para descargar
}
