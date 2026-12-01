// Funciones benchmark con rangos especificados
class BenchmarkFunctions{
    // Función esfera
    sphere = {
        name: "sphere",
        range:[-10, 10],
        evaluationType: 'min',
        fxn: function(x) {
            return x.reduce((sum, xi) => sum + xi ** 2, 0);
        }
    }
    

    // Problema de Schwefel
    schwefel = {
        name: "schwefel",
        range:[-10, 10],
        evaluationType: 'min',
        fxn: function(x) {
            return x.reduce((sum, xi) => sum + (-xi * Math.sin(Math.sqrt(Math.abs(xi)))), 0);
        }
    }

    // Función generalizada de Rosenbrock
    rosenbrock = {
        name: "rosenbrock",
        evaluationType: 'min',
        range:[-2.048, 2.048],
        fxn: function(x) {
            let sum = 0;
            for (let i = 0; i < x.length - 1; i++) {
                sum += 100 * (x[i + 1] - x[i] ** 2) ** 2 + (1 - x[i]) ** 2;
            }
            return sum;
        }
    }

    // Función de paso
    step = {
        name: "step",
        evaluationType: 'min',
        range:[-30, 30],
        fxn: function(x) {
            return x.reduce((sum, xi) => sum + Math.floor(xi + 0.5) ** 2, 0);
        }
    }

    // Función cuártica con ruido
    quarticWithNoise = {
        name: "quarticWithNoise",
        evaluationType: 'min',
        range:[-1.28, 1.28],
        fxn: function(x) {
            return x.reduce((sum, xi, i) => sum + i * xi ** 4 + Math.random(), 0);
        }
    }

    // Función generalizada de Schwefel 2.26
    schwefel226 = {
        name: "schwefel226",
        evaluationType: 'min',
        range: [-500, 500],
        fxn: function(x) {
            const sum = x.reduce((acc, xi) => acc + (-xi * Math.sin(Math.sqrt(Math.abs(xi)))), 0);
            return 418.9829 * x.length - sum;
        }
    }

    // Función generalizada de Rastrigin
    rastrigin = {
        name: "rastrigin",
        evaluationType: 'min',
        range: [-5.12, 5.12],
        fxn: function(x) {
            return x.reduce((sum, xi) => sum + (xi ** 2 - 10 * Math.cos(2 * Math.PI * xi) + 10), 0);
        }
    }

    // Función de Ackley
    ackley = {
        name: "ackley",
        evaluationType: 'min',
        range: [-32, 32],
        fxn: function(x) {
            const n = x.length;
            const sum1 = x.reduce((sum, xi) => sum + xi ** 2, 0);
            const sum2 = x.reduce((sum, xi) => sum + Math.cos(2 * Math.PI * xi), 0);
            return -20 * Math.exp(-0.2 * Math.sqrt(sum1 / n)) - Math.exp(sum2 / n) + 20 + Math.E;
        }
    }

    // Función generalizada de Griewank
    griewank = {
        name: "griewank",
        evaluationType: 'min',
        range: [-600, 600],
        fxn: function(x) {
            let sum = 0;
            let prod = 1;
            for (let i = 0; i < x.length; i++) {
                sum += x[i] ** 2 / 4000;
                prod *= Math.cos(x[i] / Math.sqrt(i + 1));
            }
            return sum - prod + 1;
        } 
    }

    // Función penalizada generalizada 1
    penalized1 = {
        name: "penalized1",
        evaluationType: 'min',
        range: [-50, 50],
        fxn: function(x) {
            const u = (xi, a, k, m) => (xi > a ? k * (xi - a) ** m : xi < -a ? k * (-xi - a) ** m : 0);
            const y = [1 + ((x[0] + 1) / 4)];
            for (let i = 1; i < x.length; i++) {
                y.push(1 + (x[i] / 4));
            }
            const sum1 = y.reduce((acc, yi) => acc + (yi - 1) ** 2 * (1 + 10 * Math.sin(Math.PI * yi + 1) ** 2), 0);
            const term1 = 10 * Math.sin(Math.PI * y[0]) ** 2;
            const term3 = (y[y.length - 1] - 1) ** 2;
            const penalty = x.reduce((sum, xi) => sum + u(xi, 50, 100, 4), 0);
            return term1 + sum1 + term3 + penalty;
        }
    }

    // Función penalizada generalizada 2
    penalized2 = {
        name: "penalized2",
        evaluationType: 'min',
        range: [-50, 50],
        fxn: function(x) {
            const u = (xi, a, k, m) => (xi > a ? k * (xi - a) ** m : xi < -a ? k * (-xi - a) ** m : 0);
            const sum1 = x.reduce((acc, xi, i) => acc + (xi - 1) ** 2 * (1 + Math.sin(3 * Math.PI * xi + 1) ** 2), 0);
            const penalty = x.reduce((sum, xi) => sum + u(xi, 50, 100, 4), 0);
            return 0.1 * sum1 + penalty;
        }
    }

    // Función principal que selecciona la función benchmark a ejecutar
    evaluate(funcName, x) {
        switch (funcName) {
            case 'sphere':
                return this.sphere.fxn(x);
            case 'schwefel':
                return this.schwefel.fxn(x);
            case 'rosenbrock':
                return this.rosenbrock.fxn(x);
            case 'step':
                return this.step.fxn(x);
            case 'quarticWithNoise':
                return this.quarticWithNoise.fxn(x);
            case 'schwefel226':
                return this.schwefel226.fxn(x);
            case 'rastrigin':
                return this.rastrigin.fxn(x);
            case 'ackley':
                return this.ackley.fxn(x);
            case 'griewank':
                return this.griewank.fxn(x);
            case 'penalized1':
                return this.penalized1.fxn(x);
            case 'penalized2':
                return this.penalized2.fxn(x);
            default:
                console.log(funcName)
                throw new Error('Función no reconocida');
        }
    }
}

// Ejemplo de uso
//const exampleVector = Array(10).fill().map(() => Math.random() * 200 - 100); // Vector aleatorio dentro del rango [-100, 100]
//const result = benchmarkFunction('sphere', exampleVector);
//console.log(`Resultado de la función sphere: ${result}`);
