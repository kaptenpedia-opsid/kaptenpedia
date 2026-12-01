<?php
require 'koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);
if (!$data) {
    echo json_encode(["status" => "error", "message" => "Data tidak valid"]);
    exit;
}

$invoice = "KPT-" . rand(100000, 999999);
$game    = mysqli_real_escape_string($conn, $data['game']);
$userId  = mysqli_real_escape_string($conn, $data['userId']);
$zoneId  = mysqli_real_escape_string($conn, $data['zoneId'] ?? '-');
$item    = mysqli_real_escape_string($conn, $data['item']);
$payment = mysqli_real_escape_string($conn, $data['payment']);
$total   = (int) $data['total'];
$wa      = mysqli_real_escape_string($conn, $data['whatsapp']);

$query = "INSERT INTO orders (invoice, game_title, user_id_game, zone_id_game, item_name, payment_method, total_price, whatsapp, status)
          VALUES ('$invoice', '$game', '$userId', '$zoneId', '$item', '$payment', $total, '$wa', 'PENDING')";

if (mysqli_query($conn, $query)) {
    echo json_encode([
        "status" => "success",
        "invoice" => $invoice,
        "message" => "Pesanan berhasil disimpan"
    ]);
} else {
    echo json_encode(["status" => "error", "message" => mysqli_error($conn)]);
}
?>