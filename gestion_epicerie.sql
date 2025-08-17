-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : dim. 17 août 2025 à 08:46
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.1.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `gestion_epicerie`
--

-- --------------------------------------------------------

--
-- Structure de la table `produits`
--

CREATE TABLE `produits` (
  `id` int(11) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `prix` decimal(10,2) NOT NULL,
  `quantite_stock` int(11) NOT NULL DEFAULT 0,
  `categorie` varchar(50) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `date_creation` timestamp NOT NULL DEFAULT current_timestamp(),
  `date_modification` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `produits`
--

INSERT INTO `produits` (`id`, `nom`, `description`, `prix`, `quantite_stock`, `categorie`, `image_url`, `date_creation`, `date_modification`) VALUES
(1, 'Riz Basmati 1kg', 'Riz parfumé de qualité supérieure', 2500.00, 50, 'Céréales', NULL, '2025-08-16 09:10:56', '2025-08-16 09:10:56'),
(2, 'Huile de Tournesol 1L', 'Huile végétale pure', 1800.00, 30, 'Huiles', NULL, '2025-08-16 09:10:56', '2025-08-16 09:10:56'),
(4, 'Lait en Poudre 400g', 'Lait en poudre enrichi', 3500.00, 25, 'Produits Laitiers', NULL, '2025-08-16 09:10:56', '2025-08-16 09:10:56'),
(5, 'Savon Chris', 'Savon naturel pour laver', 1000.00, 9, 'Hygiène', NULL, '2025-08-16 09:10:56', '2025-08-16 11:28:38'),
(6, 'Coca cola', 'Coca cola en Plastique', 1200.00, 90, 'Gazeux', NULL, '2025-08-16 10:38:43', '2025-08-16 10:38:43');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `produits`
--
ALTER TABLE `produits`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `produits`
--
ALTER TABLE `produits`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
