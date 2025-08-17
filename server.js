const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000; 


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Configuration du moteur de template EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
const indexRoutes = require('./routes/index');
app.use('/', indexRoutes);

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
    console.log(`Accédez à votre application de gestion d'épicerie`);
    console.log(`Développé par MOUHAMED Rouhed - L2 Info`);
});