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
        <!-- ICONO DE LA PÁGINA (FAVICON) -->
    <link rel="icon" href="imagenes/logo.png" type="image/png">
    <link rel="shortcut icon" href="imagenes/logo.png" type="image/png">
    <link rel="apple-touch-icon" href="imagenes/logo.png">
    
    <!-- Para diferentes dispositivos -->
    <link rel="icon" type="image/png" sizes="32x32" href="imagenes/logo.png">
    <link rel="icon" type="image/png" sizes="16x16" href="imagenes/logo.png">
    <link rel="apple-touch-icon" sizes="180x180" href="imagenes/logo.png">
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
                            <li><a href="php/registro.php">Registrarse</a></li> <!-- NUEVA LÍNEA AGREGADA -->
                        <?php endif; ?>
                    </ul>
                </nav>
        </div>
    </header>

    <main class="container">
        <section class="hero">
            <h2>Bienvenido a la Agencia De Quiniela 297</h2>
            <p>Juega a los números tradicionales con nuestra plataforma</p>
            
            <?php if(!isset($_SESSION['usuario_id'])): ?>
                <div class="cta-buttons">
                    <a href="php/inicio_sesion.php" class="btn">Iniciar Sesión</a>
                    <a href="php/registro.php" class="btn" style="background-color: #27ae60;">Crear Cuenta</a> <!-- BOTÓN AGREGADO -->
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

        <section class="prediccion">
            <h3>Predicción de Números con IA</h3>
            <div id="prediccion-resultado">
                <p>Haz clic para obtener una predicción</p>
            </div>
            <button id="btn-prediccion" class="btn">Obtener Predicción</button>
        </section>
    </main>

    <footer>
        <div class="container">
            <p>&copy; 2025 Agencia De Quiniela 297 - Todos los derechos reservados</p>
        </div>
    </footer>

    <script src="js/ia_quiniela.js"></script>
</body>
</html>