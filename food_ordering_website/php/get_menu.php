<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'db_connect.php';

$category = isset($_GET['category']) ? trim($_GET['category']) : '';

if ($category !== '' && strtolower($category) !== 'all') {
    $stmt = $conn->prepare("SELECT * FROM menu_items WHERE category = ? ORDER BY id ASC");
    $stmt->bind_param("s", $category);
    $stmt->execute();
    $result = $stmt->get_result();
} else {
    $result = $conn->query("SELECT * FROM menu_items ORDER BY id ASC");
}

if (!$result) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Failed to fetch menu items: " . $conn->error
    ]);
    exit;
}

$items = [];
while ($row = $result->fetch_assoc()) {
    $items[] = $row;
}

echo json_encode([
    "status" => "success",
    "count" => count($items),
    "data" => $items
]);

if (isset($stmt)) {
    $stmt->close();
}
$conn->close();
?>