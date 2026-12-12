<?php
header('Content-Type: application/json');
require_once 'db_connect.php';

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data || empty($data['customer']) || empty($data['items'])) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid or incomplete order payload.']);
    exit;
}

$name = trim($data['customer']['name'] ?? '');
$phone = trim($data['customer']['phone'] ?? '');
$address = trim($data['customer']['address'] ?? '');
$totalAmount = (float)($data['total_amount'] ?? 0);
$promoCode = trim($data['promo_code'] ?? '');
$itemsJson = json_encode($data['items']);

$conn->query("CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(25) NOT NULL,
    delivery_address TEXT NOT NULL,
    items_json LONGTEXT NOT NULL,
    promo_code VARCHAR(30) DEFAULT '',
    total_amount DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)");

$stmt = $conn->prepare("INSERT INTO orders (customer_name, customer_phone, delivery_address, items_json, promo_code, total_amount) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("sssssd", $name, $phone, $address, $itemsJson, $promoCode, $totalAmount);

if ($stmt->execute()) {
    echo json_encode([
        'status' => 'success',
        'order_id' => $stmt->insert_id,
        'message' => 'Order placed successfully!'
    ]);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Failed to save order in database.']);
}

$stmt->close();
$conn->close();
?>