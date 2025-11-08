// CLASE PRINCIPAL MEJORADA DE LA IA CON TENSORFLOW
class IAQuinielaTF {
    constructor() {
        // Array para almacenar los números históricos cargados desde la base de datos
        this.historial = [];
        
        // Variable donde se guardará el modelo de machine learning de TensorFlow
        this.modelo = null;
        
        // Bandera que indica si el modelo ya fue entrenado para evitar re-entrenamientos
        this.modeloListo = false;
        
        // Array de emojis para hacer visualmente atractivos los resultados de predicción
        this.emojis = ['🎯','🍀','💰','🎲','⭐','🔥','💎','🍒','🪙','🎉'];
        
        // Define cuántos números anteriores usa la IA para predecir el siguiente número
        this.longitudSecuencia = 3;
        
        // Mínimo de números requeridos en la BD para que la IA funcione (evita aleatorios)
        this.minimoDatosRequeridos = 10;
    }

    // Método asíncrono para cargar datos históricos desde la base de datos vía PHP
    async cargarHistorial() {
        try {
            // Mensaje de consola para debugging del proceso de carga
            console.log("🔍 Intentando cargar datos desde PHP...");
            
            // Realiza petición HTTP al archivo PHP que conecta con la base de datos
            const response = await fetch('php/get_numeros.php');
            
            // Verifica si la respuesta del servidor fue exitosa (status 200-299)
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            
            // Convierte la respuesta del servidor de texto a formato JSON
            const data = await response.json();
            
            // Muestra en consola la respuesta completa del PHP para debugging
            console.log("📦 Respuesta completa del PHP:", data);
            
            // Verifica que la respuesta tenga la estructura esperada: success=true y data=array
            if (data.success && Array.isArray(data.data)) {
                // Asigna los números del JSON al historial de la IA
                this.historial = data.data;
                // Muestra cuántos números se cargaron exitosamente
                console.log(`✅ ${this.historial.length} números cargados de ${data.count} totales`);
                // Muestra los primeros 10 números para verificar la calidad de los datos
                console.log("📊 Primeros 10 números:", this.historial.slice(0, 10));
            } else {
                // Lanza error si la estructura del JSON no es la esperada
                throw new Error(data.message || "Estructura de respuesta inválida");
            }
            
            // Verifica que haya suficientes números para entrenar el modelo
            if (this.historial.length < this.minimoDatosRequeridos) {
                throw new Error(`SOLO HAY ${this.historial.length} NÚMEROS. Se requieren ${this.minimoDatosRequeridos}`);
            }
            
            // Mensaje de éxito cuando se cargan suficientes datos
            console.log("🎉 Datos suficientes para aprendizaje real");
            
        } catch (error) {
            // Captura y muestra cualquier error ocurrido durante la carga de datos
            console.error("❌ ERROR CRÍTICO:", error.message);
            // Relanza el error con un mensaje más descriptivo
            throw new Error(`NO SE PUEDE USAR IA: ${error.message}`);
        }
    }

    // Método que prepara secuencias temporales para el entrenamiento de la red neuronal
    crearSecuenciasTemporales() {
        // Array para almacenar las secuencias de entrada (grupos de números consecutivos)
        const secuencias = [];
        // Array para almacenar los objetivos (número que sigue a cada secuencia)
        const objetivos = [];
        
        // Verifica que haya suficientes datos para crear al menos una secuencia completa
        if (this.historial.length <= this.longitudSecuencia) {
            throw new Error("No hay suficientes datos para crear secuencias temporales");
        }
        
        // Recorre el historial creando secuencias de entrenamiento
        for (let i = this.longitudSecuencia; i < this.historial.length; i++) {
            // Obtiene un grupo de números consecutivos (ej: [15, 23, 45])
            const secuencia = this.historial.slice(i - this.longitudSecuencia, i);
            // El número que sigue a la secuencia (ej: 67)
            const objetivo = this.historial[i];
            // Agrega la secuencia al array de entrenamiento
            secuencias.push(secuencia);
            // Agrega el objetivo al array de resultados esperados
            objetivos.push(objetivo);
        }
        
        // Muestra cuántas secuencias se crearon para entrenamiento
        console.log(`✅ Creadas ${secuencias.length} secuencias de entrenamiento`);
        // Retorna ambos arrays para el entrenamiento
        return { secuencias, objetivos };
    }

    // Método principal que entrena la red neuronal con los datos históricos
    async entrenarModelo() {
        // Si no hay historial cargado, lo carga primero
        if(this.historial.length === 0) await this.cargarHistorial();
        // Si el modelo ya está entrenado, termina la función
        if(this.modeloListo) return;

        // Obtiene las secuencias y objetivos para entrenamiento
        const {secuencias, objetivos} = this.crearSecuenciasTemporales();
        
        // Convierte las secuencias JavaScript a tensores de TensorFlow (formato matricial)
        const xs = tf.tensor2d(secuencias, [secuencias.length, this.longitudSecuencia], 'float32');
        
        // Normaliza los números del 0-99 al rango 0-1 para mejor convergencia del entrenamiento
        const xsNormalized = xs.div(99.0);
        
        // Convierte los objetivos a formato one-hot encoding (vectores binarios)
        const ys = tf.oneHot(tf.tensor1d(objetivos, 'int32'), 100);

        // Muestra información de debugging sobre las dimensiones de los datos
        console.log("📊 Dimensiones de los datos de entrenamiento:");
        console.log("Entrada (X):", xsNormalized.shape, "Tipo:", xsNormalized.dtype);
        console.log("Salida (Y):", ys.shape, "Tipo:", ys.dtype);

        // Crea un modelo secuencial de TensorFlow (capas en secuencia)
        this.modelo = tf.sequential();
        
        // Agrega primera capa densa con 128 neuronas y activación ReLU
        this.modelo.add(tf.layers.dense({
            units: 128,           // 128 neuronas en esta capa
            activation: 'relu',   // Función de activación ReLU
            inputShape: [this.longitudSecuencia]  // Forma de entrada: 3 números
        }));
        
        // Agrega segunda capa oculta con 64 neuronas
        this.modelo.add(tf.layers.dense({
            units: 64, 
            activation: 'relu'
        }));
        
        // Agrega tercera capa oculta con 32 neuronas
        this.modelo.add(tf.layers.dense({
            units: 32, 
            activation: 'relu'
        }));
        
        // Capa de salida con 100 neuronas (una por cada número posible 0-99)
        this.modelo.add(tf.layers.dense({
            units: 100, 
            activation: 'softmax'  // Softmax para distribución de probabilidades
        }));

        // Configura el modelo para entrenamiento
        this.modelo.compile({
            optimizer: tf.train.adam(0.001),  // Algoritmo de optimización Adam
            loss: 'categoricalCrossentropy',  // Función de pérdida para clasificación
            metrics: ['accuracy']              // Métrica para medir precisión
        });

        // Mensaje de inicio del entrenamiento
        console.log("🚀 Iniciando entrenamiento del modelo...");

        // Entrena el modelo con los datos preparados
        await this.modelo.fit(xsNormalized, ys, {
            epochs: 15,           // 15 pasadas completas por los datos
            batchSize: 32,        // Procesa 32 secuencias por lote
            verbose: 0,           // No muestra progreso en consola
            validationSplit: 0.1  // Usa 10% de datos para validación
        });

        // Libera memoria de los tensores para evitar fugas
        xs.dispose();
        xsNormalized.dispose();
        ys.dispose();
        
        // Marca el modelo como listo para hacer predicciones
        this.modeloListo = true;
        console.log("✅ Modelo entrenado exitosamente");
    }

    // Método principal para generar predicciones de números
    async predecir(cantidad = 5) {
        // Verificación de seguridad: no permite predicciones si hay pocos datos
        if (this.historial.length < this.minimoDatosRequeridos) {
            throw new Error(`NO SE USARÁN NÚMEROS ALEATORIOS. Se requieren ${this.minimoDatosRequeridos} números.`);
        }
        
        // Asegura que el modelo esté entrenado antes de predecir
        await this.entrenarModelo();
        // Array para almacenar las predicciones generadas
        const predicciones = [];
        
        // Toma los últimos números del historial como contexto inicial
        let contexto = this.historial.slice(-this.longitudSecuencia);
        
        // Muestra el contexto usado para la primera predicción
        console.log("🔮 Contexto para predicción:", contexto);

        // Genera predicciones hasta alcanzar la cantidad solicitada
        while(predicciones.length < cantidad) {
            try {
                // Normaliza el contexto actual al rango 0-1
                const contextoNormalized = contexto.map(n => n / 99.0);
                // Convierte el contexto a tensor para la red neuronal
                const input = tf.tensor2d([contextoNormalized], [1, this.longitudSecuencia], 'float32');
                
                // Pasa el contexto por la red neuronal para obtener probabilidades
                const output = this.modelo.predict(input);
                // Obtiene el número con mayor probabilidad (argMax)
                const predNum = output.argMax(1).dataSync()[0];
                
                // Libera memoria de los tensores de salida
                output.dispose();
                input.dispose();
                
                // Verifica que el número sea válido (0-99) y no esté repetido
                if (predNum >= 0 && predNum <= 99 && !predicciones.includes(predNum)) {
                    // Agrega la predicción al array de resultados
                    predicciones.push(predNum);
                    // Actualiza el contexto: elimina el más antiguo, agrega la nueva predicción
                    contexto = [...contexto.slice(1), predNum];
                    // Muestra la predicción en consola
                    console.log(`📊 Predicción ${predicciones.length}: ${predNum}`);
                } else {
                    // Si el número está repetido, busca la siguiente mejor opción
                    const nextBest = this.obtenerSiguienteMejor(output, predicciones);
                    if (nextBest !== -1) {
                        predicciones.push(nextBest);
                        contexto = [...contexto.slice(1), nextBest];
                        console.log(`📊 Predicción ${predicciones.length} (alternativa): ${nextBest}`);
                    }
                }
                
                // Prevención de bucle infinito: máximo el doble de intentos
                if (predicciones.length > cantidad * 2) {
                    console.warn("Demasiados intentos, completando con números únicos");
                    this.completarPredicciones(predicciones, cantidad);
                    break;
                }
            } catch (error) {
                // Captura errores en predicciones individuales
                console.error("Error en predicción individual:", error);
                break;
            }
        }

        // Si no se generaron suficientes predicciones, completa con números únicos
        if (predicciones.length < cantidad) {
            this.completarPredicciones(predicciones, cantidad);
        }

        // Formatea el resultado final: números a 2 dígitos y agrega emojis
        const resultado = predicciones.slice(0, cantidad).map(n => ({
            numero: n.toString().padStart(2, '0'),  // Formato "05" en lugar de "5"
            emoji: this.emojis[Math.floor(Math.random() * this.emojis.length)]  // Emoji aleatorio
        }));

        // Muestra el resultado final en consola
        console.log("🎉 Predicciones finales:", resultado);
        return resultado;
    }

    // Método auxiliar que busca el siguiente mejor número no repetido
    obtenerSiguienteMejor(outputTensor, prediccionesExistentes) {
        // Obtiene las probabilidades de todos los números (0-99) como array
        const probabilidades = outputTensor.dataSync();
        // Array para ordenar números por probabilidad
        const numerosOrdenados = [];
        
        // Crea objetos con número y su probabilidad
        for (let i = 0; i < probabilidades.length; i++) {
            numerosOrdenados.push({ numero: i, probabilidad: probabilidades[i] });
        }
        
        // Ordena los números de mayor a menor probabilidad
        numerosOrdenados.sort((a, b) => b.probabilidad - a.probabilidad);
        
        // Encuentra el primer número que no esté en las predicciones existentes
        for (let i = 0; i < numerosOrdenados.length; i++) {
            if (!prediccionesExistentes.includes(numerosOrdenados[i].numero)) {
                return numerosOrdenados[i].numero;
            }
        }
        
        // Retorna -1 si no encuentra números disponibles
        return -1;
    }

    // Método auxiliar para completar predicciones faltantes con números únicos
    completarPredicciones(predicciones, cantidadDeseada) {
        console.log(`Completando predicciones: ${predicciones.length} -> ${cantidadDeseada}`);
        
        // Recorre números del 0 al 99 buscando los que no se han usado
        for (let i = 0; i < 100 && predicciones.length < cantidadDeseada; i++) {
            if (!predicciones.includes(i)) {
                predicciones.push(i);
                console.log(`➕ Número completado: ${i}`);
            }
        }
    }

    // Método que retorna información del estado actual de la IA
    obtenerInfo() {
        return {
            historialCount: this.historial.length,           // Cantidad de números cargados
            modeloEntrenado: this.modeloListo,               // Si el modelo está entrenado
            longitudSecuencia: this.longitudSecuencia,       // Patrón de aprendizaje
            minimoRequerido: this.minimoDatosRequeridos,     // Mínimo requerido
            ultimosNumeros: this.historial.slice(-5),        // Últimos 5 números
            estado: this.historial.length >= this.minimoDatosRequeridos ? 
                   '✅ LISTA - Aprendiendo de BD' : '❌ INCOMPLETA - Faltan datos'  // Estado general
        };
    }
}

// Crea una instancia global de la IA para usar en toda la aplicación
const iaQuiniela = new IAQuinielaTF();

// Configura la interfaz gráfica cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    // Obtiene referencia al botón de predicción y al div de resultados
    const btn = document.getElementById('btn-prediccion');
    const resultado = document.getElementById('prediccion-resultado');

    // Verifica que el botón exista en el DOM
    if (btn) {
        // Agrega evento click al botón de predicción
        btn.addEventListener('click', async () => {
            // Deshabilita el botón para evitar múltiples clics simultáneos
            btn.disabled = true;
            // Cambia el texto del botón para indicar que está procesando
            btn.textContent = '🔄 Analizando con IA...';
            
            // Muestra mensaje de carga en el contenedor de resultados
            resultado.innerHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">🔮</div>
                    <h3 style="color: #d35400;">Analizando con Inteligencia Artificial</h3>
                    <div style="display: flex; justify-content: center; gap: 0.5rem; margin: 1rem 0;">
                        <div style="width: 10px; height: 10px; background: #e67e22; border-radius: 50%; animation: pulse 1.4s ease-in-out infinite both;"></div>
                        <div style="width: 10px; height: 10px; background: #e67e22; border-radius: 50%; animation: pulse 1.4s ease-in-out 0.3s infinite both;"></div>
                        <div style="width: 10px; height: 10px; background: #e67e22; border-radius: 50%; animation: pulse 1.4s ease-in-out 0.6s infinite both;"></div>
                    </div>
                    <p style="font-size: 0.9rem; color: #a84300;">
                        Procesando ${iaQuiniela.historial.length} números históricos...<br>
                        <small>Entrenando red neuronal</small>
                    </p>
                </div>
                <style>
                    @keyframes pulse {
                        0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; }
                        40% { transform: scale(1.2); opacity: 1; }
                    }
                </style>
            `;

            try {
                // Llama al método de predicción para obtener 5 números
                const pred = await iaQuiniela.predecir(5);
                
                // Limpia el contenedor de resultados para mostrar los nuevos números
                resultado.innerHTML = '';
                // Crea contenedor para los números predichos
                const container = document.createElement('div');
                container.style.cssText = `
                    display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem;
                `;

                // Para cada predicción, crea un elemento visual
                pred.forEach((item, index) => {
                    const numDiv = document.createElement('div');
                    // Aplica estilos CSS para cada número predicho
                    numDiv.style.cssText = `
                        width: 100px; height: 100px; border: 4px solid #e67e22; border-radius: 15px;
                        display: flex; flex-direction: column; align-items: center; justify-content: center;
                        background: linear-gradient(135deg, #e67e22 0%, #d35400 100%); color: white;
                        font-weight: bold; opacity: 0; transform: translateY(20px);
                        animation: aparecer 0.5s ease-out ${index * 0.1}s forwards;
                    `;
                    // Contenido HTML: emoji + número formateado
                    numDiv.innerHTML = `
                        <span style="font-size: 1.8rem;">${item.emoji}</span>
                        <span style="font-size: 2.2rem;">${item.numero}</span>
                    `;
                    // Agrega el número al contenedor
                    container.appendChild(numDiv);
                });

                // Agrega el contenedor al resultado final
                resultado.appendChild(container);
                
                // Crea mensaje de éxito
                const mensajeExito = document.createElement('div');
                mensajeExito.style.cssText = `
                    text-align: center; margin-top: 1.5rem; padding: 1rem;
                    background: #fef9e7; border: 2px solid #f39c12; border-radius: 10px; color: #7e5100;
                `;
                mensajeExito.innerHTML = `
                    <strong>✅ PREDICCIÓN COMPLETADA</strong><br>
                    <small>Basada en el análisis de ${iaQuiniela.historial.length} números históricos</small>
                `;
                resultado.appendChild(mensajeExito);
                
                // Agrega animación CSS para la aparición de los números
                const style = document.createElement('style');
                style.textContent = `@keyframes aparecer { to { opacity: 1; transform: translateY(0); } }`;
                document.head.appendChild(style);
                
            } catch (error) {
                // Manejo de errores: muestra mensaje amigable al usuario
                console.error("Error:", error);
                resultado.innerHTML = `
                    <div style="text-align: center; padding: 2rem; color: #c0392b;">
                        <div style="font-size: 3rem;">❌</div>
                        <h3>Error en la Predicción</h3>
                        <p><strong>${error.message}</strong></p>
                        <small>Revisa la consola (F12) para detalles</small>
                    </div>
                `;
            } finally {
                // Este bloque se ejecuta siempre, haya error o no
                btn.disabled = false;                    // Re-habilita el botón
                btn.textContent = '🔮 Predecir Números Ganadores';  // Restaura texto original
            }
        });
    }

    // Inicialización automática: carga datos al abrir la página
    console.log("🚀 Inicializando IA Quiniela...");
    iaQuiniela.cargarHistorial().then(() => {
        console.log("✅ IA inicializada correctamente");
    }).catch(error => {
        console.error("❌ Error inicializando IA:", error.message);
    });
});

// Hace la IA accesible desde la consola del navegador para debugging
window.iaQuiniela = iaQuiniela;
// Mensaje de confirmación de que la IA está cargada
console.log("✅ IA Quiniela cargada"); 
