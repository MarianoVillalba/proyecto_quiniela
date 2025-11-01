<?php
// Establecer el tipo de contenido como JSON para que el navegador lo interprete correctamente
header('Content-Type: application/json');

// Incluir el archivo de conexión a la base de datos
include '../includes/conexion.php';

// Consulta SQL para obtener todos los números de la tabla numeros_quiniela
$sql = "SELECT numero FROM numeros_quiniela";

// Ejecutar la consulta en la base de datos
$result = $conn->query($sql);

// Array vacío para almacenar los números que obtengamos de la BD
$numeros = [];

// Verificar si la consulta fue exitosa Y si hay al menos 1 registro
if($result && $result->num_rows > 0){
    
    // Recorrer cada fila del resultado de la consulta
    while($row = $result->fetch_assoc()){
        
        // Convertir el número de string a integer y agregarlo al array
        $numeros[] = (int)$row['numero'];
    }
}
?>