const mysql = require('mysql');

// Configuration simple de la base de données
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'gestion_epicerie',
    charset: 'utf8mb4'
};

// Création de la connexion
const connection = mysql.createConnection(dbConfig);

// Test de connexion
connection.connect((err) => {
    if (err) {
        console.error(' Erreur de connexion à MySQL:', err.message);
        console.log(' Vérifiez que MySQL est démarré et que vos identifiants sont corrects');
        return;
    }
    console.log(' Connexion réussie');
    console.log(` Base de données: ${dbConfig.database}`);
    console.log(` Utilisateur: ${dbConfig.user}`);
});

// Gestion des erreurs de connexion
connection.on('error', (err) => {
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
        console.log(' Reconnexion à MySQL...');
    } else {
        throw err;
    }
});

// Export de la connexion
module.exports = connection;