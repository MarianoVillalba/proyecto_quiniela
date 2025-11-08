<?php
session_start();
include '../includes/conexion.php';

if(!isset($_SESSION['usuario_id'])) {
    header("Location: inicio_sesion.php");
    exit();
}

$usuario_id = $_SESSION['usuario_id'];

// Obtener apuestas del usuario
$stmt = $conn->prepare("SELECT * FROM apuestas WHERE usuario_id = ? ORDER BY fecha DESC");
$stmt->execute([$usuario_id]);
$apuestas = $stmt->fetchAll();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mis Apuestas - Agencia De Quiniela 297</title>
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
                    <li><a href="mis_apuestas.php">Mis Apuestas</a></li>
                    <li><a href="apostar.php">Apostar</a></li>
                    <li><a href="resultados.php">Resultados</a></li>
                    <li><a href="cerrar_sesion.php">Cerrar Sesión</a></li>
                </ul>
            </nav>
        </div>
    </header>
    <br>
    <main class="container">
        <div class="form-container">
            <h2>Mis Apuestas</h2>
            <p>Saldo disponible: $<?php echo $_SESSION['saldo']; ?></p>
            
            <?php if(count($apuestas) > 0): ?>
                <div class="apuestas-lista">
                    <?php foreach($apuestas as $apuesta): ?>
                        <div class="apuesta-item">
                            <div class="apuesta-info">
                                <h4>Número: <?php echo $apuesta['numero']; ?></h4>
                                <p>Monto: $<?php echo $apuesta['monto']; ?></p>
                                <p>Fecha: <?php echo date('d/m/Y H:i', strtotime($apuesta['fecha'])); ?></p>
                            </div>
                            <div class="apuesta-estado estado-<?php echo $apuesta['estado']; ?>">
                                <?php 
                                $estados = [
                                    'pendiente' => 'Pendiente',
                                    'ganada' => 'Ganada',
                                    'perdida' => 'Perdida'
                                ];
                                echo $estados[$apuesta['estado']];
                                ?>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php else: ?>
                <p>No has realizado ninguna apuesta aún.</p>
                <a href="apostar.php" class="btn">Realizar primera apuesta</a>
            <?php endif; ?>
        </div>
    </main>
</body>
</html>