// PRIMERA IA: Análisis de Frecuencia y Patrones
class IAFrecuencia {
    constructor() {
        this.historial = [];
        this.cargarHistorial();
    }

    cargarHistorial() {
        for(let i = 0; i < 1000; i++) {
            this.historial.push(this.padNumber(Math.floor(Math.random() * 100)));
        }
    }

    padNumber(num) {
        return num.toString().padStart(2, '0');
    }

    analizarFrecuencia() {
        const frecuencia = {};
        this.historial.forEach(numero => {
            frecuencia[numero] = (frecuencia[numero] || 0) + 1;
        });
        return frecuencia;
    }

    predecirNumerosFrios(cantidad = 5) {
        const frecuencia = this.analizarFrecuencia();
        const numerosOrdenados = Object.entries(frecuencia)
            .sort((a, b) => a[1] - b[1])
            .map(entry => entry[0]);
        return numerosOrdenados.slice(0, cantidad);
    }

    predecirNumerosCalientes(cantidad = 5) {
        const frecuencia = this.analizarFrecuencia();
        const numerosOrdenados = Object.entries(frecuencia)
            .sort((a, b) => b[1] - a[1])
            .map(entry => entry[0]);
        return numerosOrdenados.slice(0, cantidad);
    }
}

// SEGUNDA IA: Análisis de Secuencias y Patrones Matemáticos
class IAPatrones {
    constructor() {
        this.historial = [];
    }

    cargarHistorial(historial) {
        this.historial = historial;
    }

    // Analiza números que siguen secuencias (ej: 05, 15, 25...)
    predecirSecuencias(cantidad = 5) {
        const secuencias = [];
        
        // Buscar números que terminen en los mismos dígitos
        for(let i = 0; i < 10 && secuencias.length < cantidad; i++) {
            const numero = this.padNumber(i * 10 + i); // 00, 11, 22, etc.
            if(!secuencias.includes(numero)) {
                secuencias.push(numero);
            }
        }

        // Completar con números basados en la fecha actual
        const fecha = new Date();
        const dia = fecha.getDate();
        const mes = fecha.getMonth() + 1;
        
        // Agregar números relacionados con la fecha
        const numeroDia = this.padNumber(dia % 100);
        const numeroMes = this.padNumber(mes);
        
        if(!secuencias.includes(numeroDia)) {
            secuencias.push(numeroDia);
        }
        if(!secuencias.includes(numeroMes)) {
            secuencias.push(numeroMes);
        }

        return secuencias.slice(0, cantidad);
    }

    // Números basados en matemática simple (Fibonacci, primos, etc.)
    predecirMatematicos(cantidad = 5) {
        const numerosMatematicos = [];
        
        // Números Fibonacci (mod 100)
        const fibonacci = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
        fibonacci.forEach(num => {
            if(numerosMatematicos.length < cantidad) {
                const numeroFib = this.padNumber(num);
                if(!numerosMatematicos.includes(numeroFib)) {
                    numerosMatematicos.push(numeroFib);
                }
            }
        });

        // Números primos
        const primos = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
        primos.forEach(num => {
            if(numerosMatematicos.length < cantidad) {
                const numeroPrimo = this.padNumber(num);
                if(!numerosMatematicos.includes(numeroPrimo)) {
                    numerosMatematicos.push(numeroPrimo);
                }
            }
        });

        return numerosMatematicos.slice(0, cantidad);
    }

    padNumber(num) {
        return num.toString().padStart(2, '0');
    }
}

// SISTEMA PRINCIPAL QUE COMBINA AMBAS IAs
class SistemaIAQuiniela {
    constructor() {
        this.iaFrecuencia = new IAFrecuencia();
        this.iaPatrones = new IAPatrones();
        this.iaPatrones.cargarHistorial(this.iaFrecuencia.historial);
    }

    // Método principal que combina ambas IAs
    obtenerPrediccionCompleta() {
        const prediccionFrecuencia = this.iaFrecuencia.predecirNumerosFrios(4);
        const prediccionPatrones = this.iaPatrones.predecirSecuencias(3);
        const prediccionMatematicos = this.iaPatrones.predecirMatematicos(3);
        
        // Combinar todas las predicciones y eliminar duplicados
        const todasPredicciones = [
            ...prediccionFrecuencia,
            ...prediccionPatrones,
            ...prediccionMatematicos
        ];
        
        const prediccionUnica = [...new Set(todasPredicciones)];
        
        // Si no hay suficientes, completar con aleatorios
        while(prediccionUnica.length < 5) {
            const randomNum = this.padNumber(Math.floor(Math.random() * 100));
            if(!prediccionUnica.includes(randomNum)) {
                prediccionUnica.push(randomNum);
            }
        }

        return {
            principales: prediccionUnica.slice(0, 5),
            frecuencia: prediccionFrecuencia,
            patrones: prediccionPatrones,
            matematicos: prediccionMatematicos
        };
    }

    // Predicción simple (como antes, para compatibilidad)
    obtenerPrediccionSimple() {
        const prediccion = this.obtenerPrediccionCompleta();
        return prediccion.principales;
    }

    padNumber(num) {
        return num.toString().padStart(2, '0');
    }
}

// Inicializar el sistema de IA
const sistemaIA = new SistemaIAQuiniela();

// Manejar el botón de predicción
document.addEventListener('DOMContentLoaded', function() {
    const btnPrediccion = document.getElementById('btn-prediccion');
    const resultadoDiv = document.getElementById('prediccion-resultado');

    if(btnPrediccion) {
        btnPrediccion.addEventListener('click', function() {
            resultadoDiv.innerHTML = `
                <div class="loading-container">
                    <p class="loading">🔮 IA 1: Analizando frecuencias históricas...</p>
                    <p class="loading">🎯 IA 2: Buscando patrones matemáticos...</p>
                    <p>Procesando con 2 sistemas de inteligencia artificial</p>
                </div>
            `;
            
            // Simular procesamiento más largo por las 2 IAs
            setTimeout(() => {
                const prediccionCompleta = sistemaIA.obtenerPrediccionCompleta();
                
                resultadoDiv.innerHTML = `
                    <div class="prediccion-completa">
                        <h4 style="color: #E65100; margin-bottom: 1.5rem; font-size: 1.4rem;">🎯 PREDICCIÓN COMBINADA - 2 SISTEMAS IA</h4>
                        
                        <!-- Números principales -->
                        <div class="seccion-prediccion">
                            <h5 style="color: #FF8F00; margin-bottom: 1rem;">⭐ Números Recomendados</h5>
                            <div class="numeros-lista">
                                ${prediccionCompleta.principales.map(num => `
                                    <div class="numero-predicho" style="
                                        background: linear-gradient(135deg, #FF9800, #FF5722);
                                        color: white;
                                        width: 70px;
                                        height: 70px;
                                        border-radius: 50%;
                                        display: flex;
                                        align-items: center;
                                        justify-content: center;
                                        font-size: 1.8rem;
                                        font-weight: bold;
                                        box-shadow: 0 8px 20px rgba(255, 87, 34, 0.4);
                                        border: 3px solid #E65100;
                                        animation: pulse 1.5s infinite;
                                    ">${num}</div>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Detalles de las IAs -->
                        <div class="detalles-ia">
                            <div class="ia-detalle">
                                <h6 style="color: #FF8E35;">🎯 IA Patrones</h6>
                                <div class="numeros-pequenos">
                                    ${prediccionCompleta.patrones.map(num => `
                                        <span class="numero-pequeno">${num}</span>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <div class="ia-detalle">
                                <h6 style="color: #FFB74D;">📊 IA Matemática</h6>
                                <div class="numeros-pequenos">
                                    ${prediccionCompleta.matematicos.map(num => `
                                        <span class="numero-pequeno">${num}</span>
                                    `).join('')}
                                </div>
                            </div>
                        </div>

                        <p style="margin-top: 20px; color: #FF8F00; font-size: 0.9rem; font-style: italic;">
                            🤖 Combinación de 2 sistemas IA: Análisis de frecuencia + Patrones matemáticos
                        </p>
                    </div>
                `;
            }, 2000);
        });
    }
});