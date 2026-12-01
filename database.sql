CREATE DATABASE IF NOT EXISTS db_kaptenpedia;
USE db_kaptenpedia;

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    invoice VARCHAR(30) NOT NULL UNIQUE,
    game_title VARCHAR(100) NOT NULL,
    user_id_game VARCHAR(100) NOT NULL,
    zone_id_game VARCHAR(50) DEFAULT '-',
    item_name VARCHAR(100) NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    total_price INT NOT NULL,
    whatsapp VARCHAR(25) NOT NULL,
    status ENUM('PENDING', 'PROSES', 'SUKSES', 'BATAL') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contoh data awal untuk Leaderboard & Cek Transaksi
INSERT INTO orders (invoice, game_title, user_id_game, zone_id_game, item_name, payment_method, total_price, whatsapp, status) VALUES
('KPT-881001', 'Mobile Legends', '12345678', '2019', 'Weekly Diamond Pass (3x)', 'QRIS', 83000, '081234567890', 'SUKSES'),
('KPT-881002', 'Free Fire', '987654321', '-', '720 Diamonds', 'DANA', 96000, '081298765432', 'SUKSES');