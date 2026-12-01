<?php
header("Content-Type: application/json");
$host = "localhost";
$user = "root";
$pass = "";
$db   = "db_kaptenpedia";

$conn = mysqli_connect($host,$user, $pass,$db);
if (!$conn) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Koneksi database gagal"]);
    exit;
}
?>