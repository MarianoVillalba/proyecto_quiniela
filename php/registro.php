<?php
session_start();
include '../includes/conexion.php';

if(isset($_SESSION['usuario_id'])) {
    header("Location: ../index.php");
    exit();
}

$error = '';
$success = '';

if($_SERVER['REQUEST_METHOD'] == 'POST') {
    $nombre = trim($_POST['nombre']);
    $email = trim($_POST['email']);
    $password = $_POST['password'];
    $confirm_password = $_POST['confirm_password'];
    
    if(empty($nombre) || empty($email) || empty($password)) {
        $error = "Todos los campos son obligatorios";
    } elseif($password !== $confirm_password) {
        $error = "Las contraseñas no coinciden";
    } elseif(strlen($password) < 6) {
        $error = "La contraseña debe tener al menos 6 caracteres";
    } else {
        $stmt = $conn->prepare("SELECT id FROM usuarios WHERE email = ?");
        $stmt->execute([$email]);
        
        if($stmt->rowCount() > 0) {
            $error = "Este email ya está registrado";
        } else {
            $password_hash = password_hash($password, PASSWORD_DEFAULT);
            
            $stmt = $conn->prepare("INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)");
            
            if($stmt->execute([$nombre, $email, $password_hash])) {
                $success = "¡Registro exitoso! Ahora puedes iniciar sesión.";
                header("refresh:2;url=inicio_sesion.php");
            } else {
                $error = "Error al registrar el usuario. Intenta nuevamente.";
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registro - Quiniela Posadas</title>
    <link rel="stylesheet" href="../css/estilos.css">
    <link rel="icon" href="../imagenes/logo.png" type="image/png">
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
        <h2>Crear Cuenta</h2>

        <?php if($error): ?>
            <div class="alert alert-error"><?php echo $error; ?></div>
        <?php endif; ?>

        <?php if($success): ?>
            <div class="alert alert-success"><?php echo $success; ?></div>
        <?php endif; ?>

        <form method="POST" action="">
            <div class="form-group">
                <label for="nombre">Nombre Completo:</label>
                <input type="text" id="nombre" name="nombre" required 
                       value="<?php echo isset($_POST['nombre']) ? htmlspecialchars($_POST['nombre']) : ''; ?>">
            </div>
            
            <div class="form-group">
                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required
                       value="<?php echo isset($_POST['email']) ? htmlspecialchars($_POST['email']) : ''; ?>">
            </div>

            <!-- PASSWORD 1 -->
            <div class="form-group password-group">
                <label for="password">Contraseña:</label>
                <div class="password-row">
                    <input type="password" id="password" name="password" required minlength="6" placeholder="Mínimo 6 caracteres" class="password-input">
                    <button type="button" class="eye-toggle" onclick="togglePassword('password', this)">🙈</button>
                </div>
            </div>

            <!-- PASSWORD 2 -->
            <div class="form-group password-group">
                <label for="confirm_password">Confirmar Contraseña:</label>
                <div class="password-row">
                    <input type="password" id="confirm_password" name="confirm_password" required minlength="6" class="password-input">
                    <button type="button" class="eye-toggle" onclick="togglePassword('confirm_password', this)">🙈</button>
                </div>
            </div>

            <button type="submit" class="btn">Registrarse</button>
        </form>

        <p style="margin-top: 1rem; text-align: center;">
            ¿Ya tienes cuenta? <a href="inicio_sesion.php">Inicia sesión aquí</a>
        </p>
    </div>
</main>

<script>
function togglePassword(fieldId, button) {
    const field = document.getElementById(fieldId);
    if (field.type === "password") {
        field.type = "text";
        button.textContent = "🙉";
    } else {
        field.type = "password";
        button.textContent = "🙈";
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirm_password');
    
    function validatePasswords() {
        if(password.value !== confirmPassword.value) {
            confirmPassword.setCustomValidity('Las contraseñas no coinciden');
        } else {
            confirmPassword.setCustomValidity('');
        }
    }
    
    password.addEventListener('input', validatePasswords);
    confirmPassword.addEventListener('input', validatePasswords);
});
</script>

</body>
</html>
