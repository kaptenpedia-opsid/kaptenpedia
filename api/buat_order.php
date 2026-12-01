<?php
require_once "koneksi.php";

$method = $_SERVER["REQUEST_METHOD"];
$action = $_GET["action"] ?? "";

if ($method === "POST") {
    $input = json_decode(file_get_contents("php://input"), true);

    if ($action === "create") {
        $invoice = mysqli_real_escape_string($conn, $input["invoice"]);
        $game    = mysqli_real_escape_string($conn, $input["game_title"]);
        $uid     = mysqli_real_escape_string($conn, $input["user_id_game"]);
        $zid     = mysqli_real_escape_string($conn, $input["zone_id_game"]);
        $item    = mysqli_real_escape_string($conn, $input["item_name"]);
        $pay     = mysqli_real_escape_string($conn, $input["payment_method"]);
        $total   = (int) $input["total_price"];
        $wa      = mysqli_real_escape_string($conn, $input["whatsapp"]);

        $sql = "INSERT INTO orders (invoice, game_title, user_id_game, zone_id_game, item_name, payment_method, total_price, whatsapp, status)
                VALUES ('$invoice', '$game', '$uid', '$zid', '$item', '$pay', $total, '$wa', 'PENDING')";

        if (mysqli_query($conn, $sql)) {
            echo json_encode(["status" => "success", "invoice" => $invoice]);
        } else {
            http_response_code(400);
            echo json_encode(["status" => "error", "message" => mysqli_error($conn)]);
        }
        exit;
    }

    if ($action === "update_status") {
        $id     = (int) $input["id"];
        $status = mysqli_real_escape_string($conn, $input["status"]);
        mysqli_query($conn, "UPDATE orders SET status='$status' WHERE id=$id");
        echo json_encode(["status" => "success"]);
        exit;
    }
}

if ($method === "GET") {
    if (isset($_GET["invoice"])) {
        $inv = mysqli_real_escape_string($conn, $_GET["invoice"]);
        $res = mysqli_query($conn, "SELECT * FROM orders WHERE invoice='$inv' LIMIT 1");
    } elseif (isset($_GET["whatsapp"])) {
        $wa  = mysqli_real_escape_string($conn, $_GET["whatsapp"]);
        $res = mysqli_query($conn, "SELECT * FROM orders WHERE whatsapp='$wa' ORDER BY id DESC");
    } else {
        $res = mysqli_query($conn, "SELECT * FROM orders ORDER BY id DESC");
    }

    $rows = [];
    while ($r = mysqli_fetch_assoc($res)) {
        $rows[] = $r;
    }
    echo json_encode($rows);
}
?>
