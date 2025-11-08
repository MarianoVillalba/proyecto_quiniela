<?php
session_start();
include '../includes/conexion.php';

if(!isset($_SESSION['usuario_id'])) {
    header("Location: inicio_sesion.php");
    exit();
}

$mensaje = '';
$error = '';

if($_SERVER['REQUEST_METHOD'] == 'POST') {
    $numero = $_POST['numero'];
    $monto = $_POST['monto'];
    $usuario_id = $_SESSION['usuario_id'];
    
    // Verificar saldo
    $stmt = $conn->prepare("SELECT saldo FROM usuarios WHERE id = ?");
    $stmt->execute([$usuario_id]);
    $saldo_actual = $stmt->fetchColumn();
    
    if($monto > $saldo_actual) {
        $error = "Saldo insuficiente. Tu saldo actual es: $" . $saldo_actual;
    } else {
        // Registrar apuesta
        $stmt = $conn->prepare("INSERT INTO apuestas (usuario_id, numero, monto) VALUES (?, ?, ?)");
        $stmt->execute([$usuario_id, $numero, $monto]);
        
        // Actualizar saldo
        $nuevo_saldo = $saldo_actual - $monto;
        $stmt = $conn->prepare("UPDATE usuarios SET saldo = ? WHERE id = ?");
        $stmt->execute([$nuevo_saldo, $usuario_id]);
        
        $_SESSION['saldo'] = $nuevo_saldo;
        
        $mensaje = "¡Apuesta realizada con éxito! Número: $numero - Monto: $$monto";
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Apostar - Agencia De Quiniela 297</title>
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
            <h2>Realizar Apuesta</h2>
            <p>Saldo disponible: $<?php echo $_SESSION['saldo']; ?></p>
            
            <?php if($mensaje): ?>
                <div class="alert alert-success"><?php echo $mensaje; ?></div>
            <?php endif; ?>
            
            <?php if($error): ?>
                <div class="alert alert-error"><?php echo $error; ?></div>
            <?php endif; ?>
            
            <form method="POST" action="">
                <div class="form-group">
                    <label for="numero">Número (00-99):</label>
                    <input type="text" id="numero" name="numero" pattern="[0-9]{2}" maxlength="2" required 
                           placeholder="Ej: 05, 42, 99">
                </div>
                
                <div class="form-group">
                    <label for="monto">Monto a apostar:</label>
                    <input type="number" id="monto" name="monto" min="1" max="1000" 
                           step="0.01" required value="10">
                </div>
                
                <button type="submit" class="btn">Realizar Apuesta</button>
            </form>
        </div>
        
        <div class="numeros-grid">
            <?php for($i = 0; $i < 100; $i++): ?>
                <div class="numero-btn" onclick="document.getElementById('numero').value = '<?php echo str_pad($i, 2, '0', STR_PAD_LEFT); ?>'">
                    <?php echo str_pad($i, 2, '0', STR_PAD_LEFT); ?>
                </div>
            <?php endfor; ?>
        </div>
    </main>

    <script>
        // Resaltar número seleccionado
        document.addEventListener('DOMContentLoaded', function() {
            const numeroInput = document.getElementById('numero');
            const numeroBtns = document.querySelectorAll('.numero-btn');
            
            numeroInput.addEventListener('input', function() {
                numeroBtns.forEach(btn => {
                    btn.classList.remove('seleccionado');
                    if(btn.textContent === numeroInput.value) {
                        btn.classList.add('seleccionado');
                    }
                });
            });
            
            numeroBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    numeroBtns.forEach(b => b.classList.remove('seleccionado'));
                    this.classList.add('seleccionado');
                });
            });
        });
    </script>
</body>
</html>