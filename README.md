# BIM-FCS - Formation Conseils Sécurité

Une application web complète de gestion pour un organisme de formation en sécurité et BIM.

## 🚀 Démarrage rapide

1. **Démarrer l'application :**
   ```bash
   npm start
   # ou directement
   node server.js
   ```

2. **Accéder à l'application :**
   Ouvrez votre navigateur et allez sur `http://localhost:3002`

## 📋 Fonctionnalités

### 🔐 Authentification
- **Administrateur** : Accès complet à toutes les fonctionnalités
- **Utilisateur** : Mode démo avec accès limité

### 📊 Tableau de bord
- Vue d'ensemble des statistiques
- Indicateurs de performance
- Alertes importantes

### ✅ Dossier Qualiopi
- Suivi des 7 critères de qualité
- Gestion documentaire par indicateur
- Progression visuelle

### 📄 BPF (Bilan Pédagogique et Financier)
- Formulaire CERFA 10443*17
- Calculs automatiques
- Export PDF

### 📁 Gestion documentaire
- Base documentaire organisée
- Recherche et filtrage
- Upload de fichiers

### 🎓 Génération de certificats
- Sélection de sessions
- Gestion des statuts stagiaires
- Export PDF personnalisé

### 🏆 Habilitations
- Suivi des certifications officielles
- Alertes d'expiration
- Statuts visuels (Actif/Expiré/Expire bientôt)

### 📚 Catalogue des formations
- Recherche et filtrage par catégorie
- Détails des formations (durée, prix, lieux)
- Accès aux sessions planifiées

### 👥 Gestion des stagiaires
- Table détaillée avec recherche
- Filtres par formation et statut
- Actions CRUD (admin seulement)

### 📅 Planning des formations
- Calendrier des sessions
- Indicateurs de remplissage
- Gestion des statuts (Planifiée/Complète/etc.)

### 📈 Statistiques et rapports
- KPIs principaux (stagiaires, formations, sessions)
- Graphiques de performance
- Taux de certification
- Export de rapports

### ⚙️ Paramètres
- Configuration des alertes
- Informations générales de l'organisme
- Paramètres de sécurité
- Préférences de notifications

## 🛠️ Technologies utilisées

- **React 18** avec Babel pour JSX
- **Tailwind CSS** pour le styling
- **jsPDF** pour la génération de PDF
- **Font Awesome** pour les icônes
- **Node.js** pour le serveur

## 📁 Structure du projet

```
node project/
├── index.html          # Application React complète
├── server.js           # Serveur HTTP simple
├── package.json        # Configuration npm
└── test.js            # Fichier existant (non utilisé)
```

## 🎯 Données de démonstration

L'application inclut des données fictives pour :
- **9 formations** (SST, SSIAP, TFP-APS, BIM, Management, etc.)
- **5 stagiaires** avec différents statuts et formations
- **5 habilitations/certifications** avec dates d'expiration
- **7 documents pédagogiques** classés par catégories
- **3 sessions de formation** avec différents statuts
- **7 critères Qualiopi** avec indicateurs détaillés
- **Alertes configurables** pour les échéances importantes

## 🔧 Développement

L'application est entièrement contenue dans un seul fichier HTML avec :
- React en mode production via CDN
- Tous les composants et données intégrés
- Interface responsive et moderne

## 📞 Support

Cette application est une démonstration complète du système BIM-FCS pour la gestion d'un organisme de formation.