const express = require('express');
const router = express.Router();
const db = require('../config/connexion');

// Route d'accueil
router.get('/', (req, res) => {
    res.render('accueil', { 
        title: 'Épicerie - Gestion de Commerce',
        page: 'accueil'
    });
});

// Route À propos
router.get('/apropos', (req, res) => {
    res.render('apropos', { 
        title: 'À Propos - MOUHAMED Rouhed',
        page: 'apropos'
    });
});

// Route pour afficher tous les produits
router.get('/produits', (req, res) => {
    const query = 'SELECT * FROM produits ORDER BY date_creation DESC';
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Erreur lors de la récupération des produits:', err);
            return res.status(500).send('Erreur serveur');
        }
        
        res.render('produits', { 
            title: 'Gestion des Produits',
            page: 'produits',
            produits: results
        });
    });
});

// Route pour afficher le formulaire d'ajout (nouveau produit)
router.get('/formulaire', (req, res) => {
    res.render('formulaire', { 
        title: 'Ajouter un Produit',
        page: 'formulaire',
        produit: null // Indique qu'il s'agit d'un ajout, pas de données de produit à pré-remplir
    });
});

// Nouvelle route pour afficher le formulaire de modification (produit existant)
router.get('/modifier/:id', (req, res) => {
    const query = 'SELECT * FROM produits WHERE id = ?';
    db.query(query, [req.params.id], (err, result) => {
        if (err) {
            console.error('Erreur lors de la récupération du produit:', err);
            return res.status(500).send('Erreur serveur');
        }
        if (result.length === 0) {
            return res.status(404).send('Produit non trouvé');
        }
        // Rend le formulaire et passe les données du produit à modifier
        res.render('formulaire', {
            title: 'Modifier le Produit',
            page: 'formulaire',
            produit: result[0]
        });
    });
});

// Route POST pour ajouter un produit
router.post('/ajouter', (req, res) => {
    const { nom, description, prix, quantite_stock, categorie } = req.body;
    const query = 'INSERT INTO produits (nom, description, prix, quantite_stock, categorie) VALUES (?, ?, ?, ?, ?)';
    
    db.query(query, [nom, description, prix, quantite_stock, categorie], (err, result) => {
        if (err) {
            console.error('Erreur lors de l\'ajout:', err);
            return res.status(500).send('Erreur lors de l\'ajout du produit');
        }
        
        res.redirect('/produits');
    });
});

// Route POST pour modifier un produit
router.post('/modifier/:id', (req, res) => {
    const { nom, description, prix, quantite_stock, categorie } = req.body;
    const query = 'UPDATE produits SET nom = ?, description = ?, prix = ?, quantite_stock = ?, categorie = ? WHERE id = ?';
    
    db.query(query, [nom, description, prix, quantite_stock, categorie, req.params.id], (err, result) => {
        if (err) {
            console.error('Erreur lors de la modification:', err);
            return res.status(500).send('Erreur lors de la modification du produit');
        }
        
        res.redirect('/produits');
    });
});

// Route pour supprimer un produit
router.get('/supprimer/:id', (req, res) => {
    const query = 'DELETE FROM produits WHERE id = ?';
    
    db.query(query, [req.params.id], (err, result) => {
        if (err) {
            console.error('Erreur lors de la suppression:', err);
            return res.status(500).send('Erreur lors de la suppression du produit');
        }
        
        res.redirect('/produits');
    });
});

module.exports = router;