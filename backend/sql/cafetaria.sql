-- phpMyAdmin SQL Dump
-- Database: `cafe` (Updated with Table Management & Sales Recap support)

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

CREATE TABLE IF NOT EXISTS `users` (
  `user_id` int(5) NOT NULL AUTO_INCREMENT,
  `user_name` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `user_pic` varchar(255) NOT NULL DEFAULT 'admin.jpg',
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `tables` (
  `table_id` int(11) NOT NULL AUTO_INCREMENT,
  `table_name` varchar(100) NOT NULL,
  `capacity` int(11) NOT NULL DEFAULT 4,
  `area` varchar(50) NOT NULL DEFAULT 'Indoor',
  `status` enum('Tersedia','Terisi') NOT NULL DEFAULT 'Tersedia',
  PRIMARY KEY (`table_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `menus` (
  `menu_id` int(11) NOT NULL AUTO_INCREMENT,
  `menu_name` varchar(255) NOT NULL,
  `price` int(11) NOT NULL,
  `category` varchar(50) NOT NULL,
  `menu_pic` varchar(255) NOT NULL,
  `menu_status` varchar(50) NOT NULL DEFAULT 'Tersedia',
  PRIMARY KEY (`menu_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `orders` (
  `order_id` int(11) NOT NULL AUTO_INCREMENT,
  `menu_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `total` int(11) DEFAULT 0,
  `table_id` int(11) NOT NULL,
  `notes` text DEFAULT NULL,
  `order_status` varchar(50) NOT NULL DEFAULT 'Diproses',
  PRIMARY KEY (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS `invoices` (
  `invoice_id` int(11) NOT NULL AUTO_INCREMENT,
  `order_id` int(11) NOT NULL,
  `total` int(11) NOT NULL,
  `date_order` varchar(20) NOT NULL,
  `invoice` varchar(50) NOT NULL,
  PRIMARY KEY (`invoice_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `tables` (`table_name`, `capacity`, `area`, `status`) VALUES
('Meja 1', 4, 'Indoor', 'Tersedia'),
('Meja 2', 4, 'Indoor', 'Tersedia'),
('Meja 3', 2, 'Window', 'Tersedia'),
('Meja 4', 4, 'Outdoor', 'Tersedia'),
('Meja VIP 1', 8, 'VIP Room', 'Tersedia');

COMMIT;
