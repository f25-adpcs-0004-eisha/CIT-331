<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'db_connect.php';

$category = isset($_GET['category']) ? trim($_GET['category']) : '';

if ($category !== '' && strtolower($category) !== 'all') {
    $stmt = $conn->prepare("SELECT * FROM menu_items WHERE category = ?");
    $stmt->bind_param("s", $category);
    $stmt->execute();
    $result = $stmt->get_result();
} else {
    $result = $conn->query("SELECT * FROM menu_items");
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
    // 1. Price aur rating ko proper Number banayein (taake 650+350 = 1000 ho, 650350 nahi)
   $row['id']      = (int)$row['item_id'];
    $row['item_id'] = (int)$row['item_id'];
    $row['price']   = (float)$row['price'];
    $row['rating']  = (float)$row['rating'];

    // 2. Images ke liye alternate keys
    $row['image'] = $row['image_url'];
    $row['img']   = $row['image_url'];

    // 3. Prep time (undefined hatane) ke liye alternate keys
    $row['time']     = $row['prep_time'];
    $row['prepTime'] = $row['prep_time'];

    $items[] = $row;
}

echo json_encode([
    "status" => "success",
    "count"  => count($items),
    "items"  => $items,
    "data"   => $items
]);

if (isset($stmt)) {
    $stmt->close();
}
$conn->close();
?>