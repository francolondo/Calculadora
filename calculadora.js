//estado de la calculadora

let numeroActual = '0';
let numeroAnterior = "";
let operador = '';
let debeReiniciar = false;
let historial = [];

//DOM

const pantalla = document.getElementById('resultado');
const expresion = document.getElementById('expresion');

// Actualizar la pantalla

function actualizarPantalla() {
    pantalla.textContent = numeroActual;
}



// Calcular resultado

function calcular(a, op, b) {
    const x = parseFloat(a);
    const y = parseFloat(b);
    if (op === '+') return x + y;
    if (op === '-') return x - y;
    if (op === '*') return x * y;
    if (op === '/') {
        if (y === 0) return null;
        return x / y;
    }
}

// escuchar clicks

document.querySelectorAll('button').forEach(boton => {
    boton.addEventListener('click', () => {
        const num = boton.dataset.num;
        const op = boton.dataset.op;
        const action = boton.dataset.action;
        const science = boton.dataset.science;

        if (num !== undefined) {
            if (numeroActual === '0' || debeReiniciar) {
                numeroActual = num;
                debeReiniciar = false;
            } else {
                numeroActual += num;
            }
            actualizarPantalla();
        }

        if (action === 'decimal') {
            if (!numeroActual.includes('.')) {
                numeroActual += '.';
                actualizarPantalla();
            }
        }

        if (op !== undefined) {
            if (operador && debeReiniciar) {
                const resultado = calcular(numeroAnterior, operador, numeroActual);
                numeroActual = resultado !== null ? String(parseFloat(resultado.toFixed(10))) : 'Error';
                actualizarPantalla();
            }
            numeroAnterior = numeroActual;
            operador = op;
            debeReiniciar = true;
            expresion.textContent = numeroActual + ' ' + boton.textContent;
        }

        if (action === 'equals') {
            if (!operador) return;
            const resultado = calcular(numeroAnterior, operador, numeroActual);
            expresion.textContent = numeroAnterior + '' + operador + '' + numeroActual + ' =';
            numeroActual = resultado !== null ? String(parseFloat(resultado.toFixed(10))) : 'Error';
            guardarHistorial(expresion.textContent, numeroActual);
            mostrarHistorial();
            operador = '';
            debeReiniciar = true;
            actualizarPantalla();
        }

        if (action === 'clear') {
            numeroActual = '0';
            numeroAnterior = '';
            operador = '';
            expresion.textContent = '';
            actualizarPantalla();
            localStorage.removeItem('historial');
            historial = [];
            mostrarHistorial();
        }

        if (action === 'sign') {
            numeroActual = String(parseFloat(numeroActual) * -1);
            actualizarPantalla();
        }

        if (action === 'percent') {
            numeroActual = String(parseFloat(numeroActual) / 100);
            debeReiniciar = true;
            actualizarPantalla();
        }

        if (science === 'sqrt') {
            if (parseFloat(numeroActual) < 0) {
                expresion.textContent = 'Error: raíz de número negativo';
            } else {
                const original = numeroActual
                numeroActual = String(Math.sqrt(parseFloat(numeroActual)));
                debeReiniciar = true;
                actualizarPantalla();
                guardarHistorial('√' + original, numeroActual)
                mostrarHistorial();
            }
        }

        if (science === 'square') {
            const original = numeroActual
            numeroActual = String(Math.pow(parseFloat(numeroActual), 2));
            debeReiniciar = true;
            actualizarPantalla();
            guardarHistorial(original + '^2', numeroActual)
            mostrarHistorial();
        }

        if (science === 'sin') {
            const original = numeroActual
            const radians = parseFloat(numeroActual) * (Math.PI / 180);
            numeroActual = String(Math.sin(radians));
            debeReiniciar = true;
            actualizarPantalla();
            guardarHistorial('sin(' + original + ')', numeroActual);
            mostrarHistorial();
        }

        if (science === 'cos') {
            const original = numeroActual
            const radians = parseFloat(numeroActual) * (Math.PI / 180);
            numeroActual = String(Math.cos(radians));
            debeReiniciar = true;
            actualizarPantalla();
            guardarHistorial('cos(' + original + ')', numeroActual);
            mostrarHistorial();
        }

        if (science === 'log') {
            if (parseFloat(numeroActual) <= 0) {
                expresion.textContent = 'Error: logaritmo de número no positivo';
            } else {
                const original = numeroActual;
                numeroActual = String(Math.log10(parseFloat(numeroActual)));
                debeReiniciar = true;
                actualizarPantalla();
                guardarHistorial('log(' + original + ')', numeroActual);
                mostrarHistorial();
            }
        }
    })

})

document.addEventListener('keydown', (event) => {
    let key = event.key;
    console.log('Tecla presionada: ' + key);
    let operadores = ['+', '-', '*', '/'];

    if (key >= '0' && key <= '9') {
        let num1 = key;
        if (numeroActual === '0' || debeReiniciar) {
            let numero = num1;
            numeroActual = numero;
            debeReiniciar = false;
        }
        else {
            numeroActual += num1;
        }
        actualizarPantalla();
    }

    if (operadores.includes(key)) {
        let operador1 = key;
        if (operador && !debeReiniciar) {
            const resultado = calcular(numeroAnterior, operador, numeroActual);
            numeroActual = resultado !== null ? String(parseFloat(resultado.toFixed(10))) : 'Error';
            actualizarPantalla();
        }
        numeroAnterior = numeroActual;
        operador = key;
        debeReiniciar = true;
        expresion.textContent = numeroActual + ' ';
    }

    if (key === '.') {
        if (!numeroActual.includes('.')) {
            numeroActual += '.';
            actualizarPantalla();
        }
    }

    if (key === 'Enter') {
        if (!operador) return;
        const resultado = calcular(numeroAnterior, operador, numeroActual);
        expresion.textContent = numeroAnterior + '' + operador + '' + numeroActual + ' =';
        numeroActual = resultado !== null ? String(parseFloat(resultado.toFixed(10))) : 'Error';
        guardarHistorial(expresion.textContent, numeroActual);
        mostrarHistorial();
        operador = '';
        debeReiniciar = true;
        actualizarPantalla();
    }

    if (key === 'Backspace') {
        numeroActual = numeroActual.slice(0, -1);
        actualizarPantalla();
        if (numeroActual === '') {
            numeroActual = '0';
            numeroAnterior = '';
            operador = '';
            actualizarPantalla();
        }
    }

    if (key === 'Escape') {
        numeroActual = '0';
        numeroAnterior = '';
        operador = '';
        expresion.textContent = '';
        actualizarPantalla();
        localStorage.removeItem('historial');
        historial = [];
        mostrarHistorial();
    }

    if (key === '%') {
        numeroActual = String(parseFloat(numeroActual) / 100);
        actualizarPantalla();
    }


})

// guardar historial luego de cada operacion
function guardarHistorial(expresion, resultado) {
    historial.push(expresion + ' ' + resultado);
    localStorage.setItem('historial', JSON.stringify(historial));
    console.log('Historial: ', historial);
}

// Función para mostrar el historial
function mostrarHistorial() {
    const historialDiv = document.getElementById('historial');
    historialDiv.innerHTML = ''
    historial.slice(-3).reverse().forEach(item => {
        const p = document.createElement('p');
        p.textContent = item;
        historialDiv.appendChild(p);
    })
}

// Modo oscuro
const darkToggle = document.getElementById('darkToggle');
darkToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// Mostrar historial al cargar la página
const guardado = JSON.parse(localStorage.getItem('historial'));
if (guardado) {
    historial = guardado;
    mostrarHistorial();
}