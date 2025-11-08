<?php
// Establecer el tipo de contenido como JSON para que el navegador lo interprete correctamente
header('Content-Type: application/json');

// Incluir el archivo de conexión a la base de datos
include '../includes/conexion.php';

// Array para la respuesta
$response = [
    'success' => false,
    'data' => [],
    'message' => '',
    'count' => 0
];

try {
    // Consulta SQL para obtener todos los números de la tabla numeros_quiniela
    $sql = "SELECT numero FROM numeros_quiniela ORDER BY id ASC";
    
    // Ejecutar la consulta en la base de datos (PDO)
    $stmt = $conn->query($sql);

    // Verificar si la consulta fue exitosa
    if($stmt === false) {
        throw new Exception("Error en la consulta");
    }

    // Obtener todos los resultados
    $resultados = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Verificar si hay registros (PDO usa count() en lugar de num_rows)
    if(count($resultados) > 0) {
        $numeros = [];
        
        // Recorrer cada fila del resultado de la consulta
        foreach($resultados as $row) {
            // Convertir el número de string a integer y agregarlo al array
            $numero = (int)$row['numero'];
            if($numero >= 0 && $numero <= 99) {
                $numeros[] = $numero;
            }
        }
        
        $response['success'] = true;
        $response['data'] = $numeros;
        $response['count'] = count($numeros);
        $response['message'] = 'Datos cargados correctamente';
        
    } else {
        $response['message'] = 'No hay datos en la base de datos';
    }
    
} catch (Exception $e) {
    $response['message'] = 'Error: ' . $e->getMessage();
}

// Cerrar conexión (PDO - no necesita close(), pero podemos poner null)
$conn = null;

// ENVIAR LA RESPUESTA COMO JSON - ESTA LÍNEA ES OBLIGATORIA
echo json_encode($response);
exit;
?>