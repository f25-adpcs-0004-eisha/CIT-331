<?php
header('Content-Type: application/json');
require_once 'db_connect.php';

$orderId = isset($_GET['order_id']) ? (int)$_GET['order_id'] : 0;

if ($orderId <= 0) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Please enter a valid numeric Order ID.'
    ]);
    exit;
}

$stmt = $conn->prepare("SELECT id, customer_name, delivery_address, promo_code, total_amount, created_at FROM orders WHERE id = ? LIMIT 1");
if (!$stmt) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Unable to check order status right now.'
    ]);
    exit;
}

$stmt->bind_param("i", $orderId);
$stmt->execute();
$result = $stmt->get_result();

if ($row = $result->fetch_assoc()) {
    echo json_encode([
        'status' => 'success',
        'order' => [
            'order_id' => (int)$row['id'],
            'customer_name' => $row['customer_name'],
            'delivery_address' => $row['delivery_address'],
            'promo_code' => $row['promo_code'],
            'total_amount' => (float)$row['total_amount'],
            'order_status' => 'Preparing & Out for Delivery',
            'created_at' => $row['created_at']
        ]
    ]);
} else {
    echo json_encode([
        'status' => 'error',
        'message' => "No order found with ID #{$orderId}."
    ]);
}

$stmt->close();
$conn->close();
?>