<?php
session_start();
include '../includes/conexion.php';

// Obtener últimos resultados
$stmt = $conn->prepare("SELECT * FROM numeros_quiniela ORDER BY fecha DESC LIMIT 10");
$stmt->execute();
$resultados = $stmt->fetchAll();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Resultados - Agencia De Quiniela 297</title>
    <link rel="stylesheet" href="../css/estilos.css">
    <!-- ICONO DE LA PÁGINA (FAVICON) CORREGIDO -->
    <link rel="icon" href="../imagenes/logo.png" type="image/png">
    <link rel="shortcut icon" href="../imagenes/logo.png" type="image/png">
    <link rel="apple-touch-icon" href="../imagenes/logo.png">
    
    <!-- Para diferentes dispositivos -->
    <link rel="icon" type="image/png" sizes="32x32" href="../imagenes/logo.png">
    <link rel="icon" type="image/png" sizes="16x16" href="../imagenes/logo.png">
    <link rel="apple-touch-icon" sizes="180x180" href="../imagenes/logo.png">
</head>
<body>
    <header>
        <div class="container">
            <h1>Agencia De Quiniela 297</h1>
            <nav>
                <ul>
                    <li><a href="../index.php">Inicio</a></li>
                    <?php if(isset($_SESSION['usuario_id'])): ?>
                        <li><a href="mis_apuestas.php">Mis Apuestas</a></li>
                        <li><a href="apostar.php">Apostar</a></li>
                        <li><a href="resultados.php">Resultados</a></li>
                        <li><a href="cerrar_sesion.php">Cerrar Sesión</a></li>
                    <?php else: ?>
                        <li><a href="inicio_sesion.php">Iniciar Sesión</a></li>
                    <?php endif; ?>
                </ul>
            </nav>
        </div>
    </header>
    <br>
    <main class="container">
        <div class="form-container">
            <h2>Últimos Resultados</h2>
            
            <?php if(count($resultados) > 0): ?>
                <div class="apuestas-lista">
                    <?php foreach($resultados as $resultado): ?>
                        <div class="apuesta-item">
                            <div class="apuesta-info">
                                <h4>Número Ganador: <?php echo $resultado['numero']; ?></h4>
                                <p>Fecha: <?php echo date('d/m/Y', strtotime($resultado['fecha'])); ?></p>
                                <p>Sorteo: <?php echo $resultado['sorteo']; ?></p>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php else: ?>
                <p>No hay resultados disponibles.</p>
            <?php endif; ?>
        </div>
    </main>
</body>
</html>