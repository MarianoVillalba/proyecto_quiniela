<?php
session_start();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Agencia De Quiniela 297</title>
    <link rel="stylesheet" href="css/estilos.css">
    <link rel="icon" href="imagenes/logo.png" type="image/png">
</head>
<body>
    <header>
        <div class="container">
            <div class="logo-container">
                <img src="imagenes/logo.png" alt="Logo Quiniela 297" class="logo">
                <h1>Agencia De Quiniela 297</h1>
                <nav>
                    <ul>
                        <li><a href="index.php">Inicio</a></li>
                        <?php if(isset($_SESSION['usuario_id'])): ?>
                            <li><a href="php/mis_apuestas.php">Mis Apuestas</a></li>
                            <li><a href="php/apostar.php">Apostar</a></li>
                            <li><a href="php/resultados.php">Resultados</a></li>
                            <li><a href="php/cerrar_sesion.php">Cerrar Sesión</a></li>
                        <?php else: ?>
                            <li><a href="php/inicio_sesion.php">Iniciar Sesión</a></li>
                            <li><a href="php/registro.php">Registrarse</a></li>
                        <?php endif; ?>
                    </ul>
                </nav>
            </div>
        </div>
    </header>
    <br>
    <main class="container">
        <!-- CONTENEDOR FLEX PARA PONER LAS DOS SECCIONES AL LADO -->
        <div style="display: flex; gap: 2rem; align-items: flex-start;">
            
            <!-- SECCIÓN IZQUIERDA: BIENVENIDA Y LOGIN -->
            <section class="hero" style="flex: 1;">
                <h2>Bienvenido a la Agencia De Quiniela 297</h2>
                <p>Juega a los números tradicionales con nuestra plataforma</p>
                
                <?php if(!isset($_SESSION['usuario_id'])): ?>
                    <div class="cta-buttons">
                        <a href="php/inicio_sesion.php" class="btn">Iniciar Sesión</a>
                        <a href="php/registro.php" class="btn" style="background-color: #27ae60;">Crear Cuenta</a>
                    </div>
                <?php else: ?>
                    <div class="user-info">
                        <h3>Hola, <?php echo $_SESSION['usuario_nombre']; ?></h3>
                        <p>Saldo disponible: $<?php echo $_SESSION['saldo']; ?></p>
                        <div class="actions">
                            <a href="php/apostar.php" class="btn">Hacer Apuesta</a>
                            <a href="php/mis_apuestas.php" class="btn">Ver Mis Apuestas</a>
                        </div>
                    </div>
                <?php endif; ?>
            </section>

            <!-- SECCIÓN DERECHA: PREDICCIÓN CON IA -->
            <section class="prediccion" style="flex: 1;">
                <h3>Predicción de Números con IA</h3>
                <div id="prediccion-resultado">
                    <p>Haz clic para obtener una predicción</p>
                </div>
                <button id="btn-prediccion" class="btn">Obtener Predicción</button>
            </section>
            
        </div>
    </main>

    <footer>
        <div class="container">
            <p>&copy; 2025 Agencia De Quiniela 297 - Todos los derechos reservados</p>
        </div>
    </footer>

    <!-- TensorFlow.js -->
    <script src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.10.0/dist/tf.min.js"></script>
    <!-- Script de IA -->
    <script src="js/ia_quiniela.js"></script>
</body>
</html>