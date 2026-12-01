<?php
require 'koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);
$action = $data['action'] ?? '';

if ($action === 'register') {
    $nama     = mysqli_real_escape_string($conn, $data['nama']);
    $username = mysqli_real_escape_string($conn, $data['username']);
    $email    = mysqli_real_escape_string($conn, $data['email']);
    $wa       = mysqli_real_escape_string($conn, $data['whatsapp']);
    $pass     = password_hash($data['password'], PASSWORD_DEFAULT);

    $cek = mysqli_query($conn, "SELECT id FROM users WHERE username='$username' OR email='$email'");
    if (mysqli_num_rows($cek) > 0) {
        echo json_encode(["status" => "error", "message" => "Username atau Email sudah terdaftar!"]);
        exit;
    }

    $query = "INSERT INTO users (nama_lengkap, username, email, whatsapp, password) VALUES ('$nama', '$username', '$email', '$wa', '$pass')";
    if (mysqli_query($conn, $query)) {
        echo json_encode(["status" => "success", "message" => "Pendaftaran berhasil! Silakan login."]);
    } else {
        echo json_encode(["status" => "error", "message" => mysqli_error($conn)]);
    }

} elseif ($action === 'login') {
    $userInput = mysqli_real_escape_string($conn, $data['userInput']);
    $password  = $data['password'];

    $res = mysqli_query($conn, "SELECT * FROM users WHERE username='$userInput' OR email='$userInput' LIMIT 1");
    if ($row = mysqli_fetch_assoc($res)) {
        if (password_verify($password, $row['password'])) {
            echo json_encode([
                "status" => "success",
                "user" => [
                    "nama" => $row['nama_lengkap'],
                    "username" => $row['username'],
                    "email" => $row['email'],
                    "whatsapp" => $row['whatsapp']
                ]
            ]);
        } else {
            echo json_encode(["status" => "error", "message" => "Password salah!"]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "Akun tidak ditemukan! Silakan daftar terlebih dahulu."]);
    }
}
?>