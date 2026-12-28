<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'db_connect.php';

$code = isset($_GET['code']) ? strtoupper(trim($_GET['code'])) : '';

if ($code === '') {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Please enter a promo code."
    ]);
    exit;
}

// Available promo codes
$promos = [
    "FLAVOUR20" => 20, // 20% off
    "WELCOME10" => 10  // 10% off
];

if (array_key_exists($code, $promos)) {
    echo json_encode([
        "status" => "success",
        "code" => $code,
        "discount_percent" => $promos[$code],
        "message" => "Promo code applied! {$promos[$code]}% discount."
    ]);
} else {
    http_response_code(404);
    echo json_encode([
        "status" => "error",
        "message" => "Invalid or expired promo code."
    ]);
}

$conn->close();
?>