// CLASE PRINCIPAL DE LA IA CON TENSORFLOW
class IAQuinielaTF {
    constructor() {
        // Array para almacenar los números históricos de la base de datos
        this.historial = [];
        
        // Variable para guardar el modelo de machine learning
        this.modelo = null;
        
        // Bandera para saber si el modelo ya fue entrenado
        this.modeloListo = false;
        
        // Array de emojis para hacer más atractiva la visualización
        this.emojis = ['🎯','🍀','💰','🎲','⭐','🔥','💎','🍒','🪙','🎉'];
    }

    // MÉTODO PARA CARGAR DATOS DESDE LA BASE DE DATOS
    async cargarHistorial() {
        try {
            // Hacer petición al archivo PHP que obtiene los números de la BD
            const response = await fetch('php/get_numeros.php');
            
            // Convertir la respuesta a formato JSON
            const data = await response.json();
            
            // Mostrar en consola para debugging
            console.log("Historial desde PHP:", data);
            
            // Convertir los números de string a número y filtrar valores inválidos
            this.historial = data.map(n => parseInt(n)).filter(n => !isNaN(n));
        } catch (error) {
            // Si hay error (archivo PHP no existe, etc.), usar datos de ejemplo
            console.warn("No se pudo cargar historial, usando datos de ejemplo");
            
            // Generar 50 números aleatorios como respaldo
            this.historial = Array.from({length: 50}, () => Math.floor(Math.random() * 100));
        }

        // Si después de todo tenemos menos de 5 números, generar más datos de ejemplo
        if(this.historial.length < 5){
            this.historial = Array.from({length: 50}, () => Math.floor(Math.random() * 100));
        }
    }

    // MÉTODO PARA ENTRENAR EL MODELO DE MACHINE LEARNING
    async entrenarModelo() {
        // Si no hay historial, cargarlo primero
        if(this.historial.length === 0) await this.cargarHistorial();
        
        // Si el modelo ya está entrenado, no hacer nada
        if(this.modeloListo) return;

        // Crear tensor de entrada (X) - usa los índices de los números
        const xs = tf.tensor2d(this.historial.map((_, i) => [i]));
        
        // Crear tensor de salida (Y) - los números reales del historial
        const ys = tf.tensor1d(this.historial.map(n => n), 'int32');

        // CREAR LA ARQUITECTURA DE LA RED NEURONAL
        this.modelo = tf.sequential();
        
        // Capa 1: 16 neuronas con activación ReLU
        this.modelo.add(tf.layers.dense({units: 16, activation:'relu', inputShape:[1]}));
        
        // Capa 2: 16 neuronas con activación ReLU
        this.modelo.add(tf.layers.dense({units: 16, activation:'relu'}));
        
        // Capa 3: 100 neuronas (una por cada número 0-99) con activación Softmax
        this.modelo.add(tf.layers.dense({units: 100, activation:'softmax'}));

        // COMPILAR EL MODELO
        this.modelo.compile({
            optimizer:'adam',      // Algoritmo de optimización
            loss:'sparseCategoricalCrossentropy'  // Función de pérdida
        });

        // ENTRENAR EL MODELO con los datos
        await this.modelo.fit(xs, ys, {
            epochs:5,    // 5 pasadas completas por los datos
            verbose:0    // No mostrar progreso en consola
        });
        
        // Marcar que el modelo está listo para usar
        this.modeloListo = true;
    }

    // MÉTODO PRINCIPAL PARA HACER PREDICCIONES
    async predecir(cantidad=5) {
        try {
            // Asegurarse de que el modelo esté entrenado
            await this.entrenarModelo();
            
            // Array para guardar las predicciones
            const predicciones = [];
            
            // Obtener el último índice del historial para predecir números futuros
            const ultimoIndice = this.historial.length;

            // Generar la cantidad de predicciones solicitadas
            while(predicciones.length < cantidad){
                // Crear tensor de entrada para la predicción
                const input = tf.tensor2d([[ultimoIndice + predicciones.length]]);
                
                // Hacer la predicción con el modelo
                const output = this.modelo.predict(input);
                
                // Obtener el número predicho (índice del valor más alto)
                const predNum = output.argMax(1).dataSync()[0];
                
                // Si el número no está repetido, agregarlo a las predicciones
                if(!predicciones.includes(predNum)) predicciones.push(predNum);
            }

            // Convertir números a formato string y agregar emojis aleatorios
            return predicciones.map(n => ({
                numero: n.toString().padStart(2,'0'),  // Formatear a 2 dígitos
                emoji: this.emojis[Math.floor(Math.random() * this.emojis.length)]
            }));
        } catch(e){
            // Si hay error en la IA, usar números aleatorios como respaldo
            console.error("Error en IA:", e);
            
            return this.generarAleatorios(cantidad).map(n => ({
                numero: n,
                emoji: this.emojis[Math.floor(Math.random() * this.emojis.length)]
            }));
        }
    }

    // MÉTODO DE RESPALDO PARA GENERAR NÚMEROS ALEATORIOS
    generarAleatorios(cantidad){
        const nums = [];
        
        // Generar números únicos del 0 al 99
        while(nums.length < cantidad){
            const n = Math.floor(Math.random()*100);
            
            // Solo agregar si no está repetido
            if(!nums.includes(n)) nums.push(n.toString().padStart(2,'0'));
        }
        
        return nums;
    }
}

// CREAR UNA INSTANCIA DE LA IA (objeto)
const iaQuiniela = new IAQuinielaTF();

// CONFIGURAR EL BOTÓN DE PREDICCIÓN CUANDO LA PÁGINA CARGUE
document.addEventListener('DOMContentLoaded', ()=> {
    // Obtener referencia al botón y al div de resultados
    const btn = document.getElementById('btn-prediccion');
    const resultado = document.getElementById('prediccion-resultado');

    // Si el botón existe, agregar evento click
    btn?.addEventListener('click', async ()=> {
        // Deshabilitar botón para evitar múltiples clics
        btn.disabled = true;
        
        // Mostrar mensaje de carga
        resultado.innerHTML = `<p class="loading">🔮 Analizando historial con IA...</p>`;

        // Obtener predicciones de la IA
        const pred = await iaQuiniela.predecir(5);

        // Limpiar el contenedor de resultados
        resultado.innerHTML = '';
        
        // Crear contenedor para los números
        const container = document.createElement('div');
        container.className = 'numeros-lista';

        // Crear un div para cada número predicho
        pred.forEach(item => {
            const numDiv = document.createElement('div');
            numDiv.className = 'numero-predicho';
            
            // HTML interno con emoji y número
            numDiv.innerHTML = `
                <span style="font-size:2rem">${item.emoji}</span><br>
                <span style="font-size:2.5rem; font-weight:bold;">${item.numero}</span>
            `;
            
            // Estilos personalizados para hacerlos más grandes
            numDiv.style.width = '100px';
            numDiv.style.height = '100px';
            numDiv.style.fontSize = '2rem';
            numDiv.style.borderWidth = '4px';

            // Agregar el número al contenedor
            container.appendChild(numDiv);
        });

        // Agregar el contenedor al resultado final
        resultado.appendChild(container);
        
        // Re-habilitar el botón
        btn.disabled = false;
    });
});