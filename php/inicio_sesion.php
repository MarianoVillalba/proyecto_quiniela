<?php
session_start();
include '../includes/conexion.php';

if(isset($_SESSION['usuario_id'])) {
    header("Location: ../index.php");
    exit();
}

$error = '';

if($_SERVER['REQUEST_METHOD'] == 'POST') {
    $email = trim($_POST['email']);
    $password = $_POST['password'];
    
    $stmt = $conn->prepare("SELECT id, nombre, password, saldo FROM usuarios WHERE email = ?");
    $stmt->execute([$email]);
    $usuario = $stmt->fetch();
    
    if($usuario && password_verify($password, $usuario['password'])) {
        $_SESSION['usuario_id'] = $usuario['id'];
        $_SESSION['usuario_nombre'] = $usuario['nombre'];
        $_SESSION['saldo'] = $usuario['saldo'];
        
        header("Location: ../index.php");
        exit();
    } else {
        $error = "Email o contraseña incorrectos";
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Iniciar Sesión - Quiniela Posadas</title>
    <link rel="stylesheet" href="../css/estilos.css">
    <!-- ICONO DE LA PÁGINA -->
    <link rel="icon" href="../imagenes/logo.png" type="image/png">
    <link rel="shortcut icon" href="../imagenes/logo.png" type="image/png">
</head>
<body>
    <header>
        <div class="container">
            <h1>Quiniela Posadas</h1>
            <nav>
                <ul>
                    <li><a href="../index.php">Inicio</a></li>
                    <li><a href="inicio_sesion.php">Iniciar Sesión</a></li>
                    <li><a href="registro.php">Registrarse</a></li>
                </ul>
            </nav>
        </div>
    </header>
    <br>
    <main class="container">
        <div class="form-container">
            <h2>Iniciar Sesión</h2>
            
            <?php if($error): ?>
                <div class="alert alert-error"><?php echo $error; ?></div>
            <?php endif; ?>
            
            <form method="POST" action="">
                <div class="form-group">
                    <label for="email">Email:</label>
                    <input type="email" id="email" name="email" required
                           value="<?php echo isset($_POST['email']) ? htmlspecialchars($_POST['email']) : ''; ?>">
                </div>
                
                <div class="form-group password-group">
                    <label for="password">Contraseña:</label>
                    <div class="password-row">
                        <input type="password" id="password" name="password" required class="password-input">
                        <button type="button" class="eye-toggle" onclick="togglePassword()">
                            🙈
                        </button>
                    </div>
                </div>
                
                <button type="submit" class="btn">Iniciar Sesión</button>
            </form>
            
            <p style="margin-top: 1rem; text-align: center;">
                ¿No tienes cuenta? <a href="registro.php">Regístrate aquí</a>
            </p>
            
            <p style="margin-top: 1rem; text-align: center; font-size: 0.9em;">
                <strong>Usuario de prueba:</strong><br>
                Email: demo@quiniela.com<br>
                Contraseña: password
            </p>
        </div>
    </main>

    <script>
        function togglePassword() {
            const passwordInput = document.getElementById('password');
            const eyeButton = document.querySelector('.eye-toggle');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                eyeButton.textContent = '🙉';
            } else {
                passwordInput.type = 'password';
                eyeButton.textContent = '🙈';
            }
        }
    </script>
</body>
</html>