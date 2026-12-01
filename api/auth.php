<?php
require_once "koneksi.php";

$input  = json_decode(file_get_contents("php://input"), true);
$action = $_GET["action"] ?? "";

if ($action === "register") {
    $username = mysqli_real_escape_string($conn, $input["username"]);
    $email    = mysqli_real_escape_string($conn, $input["email"]);
    $wa       = mysqli_real_escape_string($conn, $input["whatsapp"]);
    $password = mysqli_real_escape_string($conn, $input["password"]);

    $cek = mysqli_query($conn, "SELECT id FROM users WHERE email='$email' LIMIT 1");
    if (mysqli_num_rows($cek) > 0) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Email sudah terdaftar."]);
        exit;
    }

    $sql = "INSERT INTO users (username, email, whatsapp, password, role)
            VALUES ('$username', '$email', '$wa', '$password', 'member')";

    if (mysqli_query($conn, $sql)) {
        echo json_encode(["status" => "success"]);
    } else {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => mysqli_error($conn)]);
    }
    exit;
}

if ($action === "login") {
    $user = mysqli_real_escape_string($conn, $input["user"]);
    $pass = mysqli_real_escape_string($conn, $input["password"]);

    $sql = "SELECT id, username, email, whatsapp, role FROM users
            WHERE (email='$user' OR username='$user') AND password='$pass' LIMIT 1";
    $res = mysqli_query($conn, $sql);

    if ($row = mysqli_fetch_assoc($res)) {
        echo json_encode(["status" => "success", "user" => $row]);
    } else {
        http_response_code(401);
        echo json_encode(["status" => "error", "message" => "Email/Username atau Password salah!"]);
    }
    exit;
}
?>
