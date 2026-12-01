<?php
require 'koneksi.php';

$invoice = mysqli_real_escape_string($conn, $_GET['invoice'] ?? '');
$result = mysqli_query($conn, "SELECT * FROM orders WHERE invoice = '$invoice' LIMIT 1");

if ($row = mysqli_fetch_assoc($result)) {
    echo json_encode(["status" => "success", "data" => $row]);
} else {
    echo json_encode(["status" => "not_found", "message" => "Nomor Invoice tidak ditemukan"]);
}
?>