<?php
require 'koneksi.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $res = mysqli_query($conn, "SELECT * FROM orders ORDER BY id DESC");
    $orders = [];
    while ($row = mysqli_fetch_assoc($res)) {
        $orders[] = $row;
    }
    echo json_encode(["status" => "success", "orders" => $orders]);
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = (int) $data['id'];
    $status = mysqli_real_escape_string($conn, $data['status']);
    mysqli_query($conn, "UPDATE orders SET status = '$status' WHERE id = $id");
    echo json_encode(["status" => "success"]);
}
?>