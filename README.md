# OrderOps - Plateforme de Gestion des Commandes

Une solution complète et moderne pour gérer les commandes, produits et clients. Construite avec FastAPI, React et Docker.

## 🚀 Fonctionnalités

- **Gestion des Commandes** : CRUD complet, suivi du statut, génération automatique de références
- **Gestion des Produits** : Catalogue avec catégories, gestion du stock, alertes de rupture
- **Gestion des Clients** : Annuaire complet, historique des commandes, CA total
- **Tableau de Bord** : Statistiques en temps réel, graphiques, alertes
- **Authentification** : JWT tokens sécurisés avec RBAC (admin, manager, viewer)
- **Devise** : Dinar Tunisien (TND) par défaut, conversion de devises
- **Localisation** : Interface entièrement en français
- **API Documentation** : Swagger UI interactive

## 🛠️ Stack Technologique

### Backend
- **FastAPI** - Framework web Python ultra-performant
- **Python 3.11** - Langage backend
- **PostgreSQL 15** - Base de données relationnelle
- **SQLAlchemy** - ORM pour les requêtes base de données
- **Redis 7** - Cache pour les taux de change
- **JWT** - Authentification sécurisée
- **Pydantic** - Validation des données

### Frontend
- **React 18** - Framework JavaScript pour l'UI
- **Vite** - Bundler ultra-rapide
- **Tailwind CSS** - Framework CSS utility-first
- **React Router** - Routeur pour SPA
- **React Hot Toast** - Notifications utilisateur
- **Chart.js** - Graphiques

### Devops
- **Docker** - Containerisation
- **Docker Compose** - Orchestration multi-conteneurs
- **Nginx** - Serveur web/reverse proxy

## 📋 Prérequis

- Docker et Docker Compose installés
- Git (optionnel, pour cloner le projet)

## 🚀 Démarrage Rapide

### 1. Cloner le projet
```bash
git clone https://github.com/votre-username/orderops.git
cd orderops
```

### 2. Lancer l'application
```bash
docker compose up --build
```

### 3. Accéder à l'application
- **Frontend** : http://localhost:3000
- **API** : http://localhost:8000
- **Documentation Swagger** : http://localhost:8000/api/docs

### 4. Se connecter
- **Username** : admin
- **Password** : admin123

## 📁 Structure du Projet

```
orderops/
├── backend/                 # API FastAPI
│   ├── app/
│   │   ├── main.py         # Point d'entrée
│   │   ├── core/           # Configuration, DB, sécurité
│   │   ├── models/         # Modèles SQLAlchemy
│   │   ├── schemas/        # Schémas Pydantic
│   │   ├── routers/        # Routes/endpoints
│   │   └── services/       # Logique métier
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/               # Application React
│   ├── src/
│   │   ├── pages/         # Pages de l'application
│   │   ├── components/    # Composants réutilisables
│   │   ├── App.jsx        # Composant racine
│   │   └── main.jsx       # Point d'entrée
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile
├── docker-compose.yml     # Configuration Docker Compose
├── .env.example           # Variables d'environnement exemple
└── README.md              # Ce fichier
```

## 🔧 Configuration

### Variables d'environnement

Créez un fichier `.env` basé sur `.env.example` :

```bash
DATABASE_URL=postgresql://orderuser:[REDACTED]@postgres:5432/orderdevops
REDIS_URL=redis://redis:6379/0
SECRET_KEY=your-super-secret-key-change-in-production
DEFAULT_CURRENCY=TND
```

## 🧪 Données de Test

L'application inclut des données pré-remplies :

- **6 clients** : Acme Corp, TechSolutions, Global Industries, etc.
- **8 produits** : Laptop Pro, Souris, Écran 4K, etc.
- **8 commandes** : Avec différents statuts

Tous les montants utilisent le Dinar Tunisien (TND).

## 📚 API Documentation

### Authentification

```bash
# Connexion
POST /api/v1/auth/login
{
  "username": "admin",
  "password": "admin123"
}

# Réponse
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer",
  "user": {...}
}
```

### Endpoints Principaux

```
# Commandes
GET    /api/v1/orders              - Lister les commandes
POST   /api/v1/orders              - Créer une commande
GET    /api/v1/orders/{order_id}   - Détails d'une commande
PUT    /api/v1/orders/{order_id}   - Modifier une commande
DELETE /api/v1/orders/{order_id}   - Supprimer une commande

# Produits
GET    /api/v1/products            - Lister les produits
POST   /api/v1/products            - Ajouter un produit
GET    /api/v1/products/{id}       - Détails d'un produit
PUT    /api/v1/products/{id}       - Modifier un produit
DELETE /api/v1/products/{id}       - Supprimer un produit

# Clients
GET    /api/v1/customers           - Lister les clients
POST   /api/v1/customers           - Ajouter un client
GET    /api/v1/customers/{id}      - Détails d'un client
PUT    /api/v1/customers/{id}      - Modifier un client
DELETE /api/v1/customers/{id}      - Supprimer un client

# Dashboard
GET    /api/v1/dashboard/stats     - Statistiques
```

Consultez http://localhost:8000/api/docs pour la documentation interactive complète.

## 🔒 Sécurité

- Authentification JWT avec tokens à expiration
- Hashage sécurisé des mots de passe (bcrypt)
- Contrôle d'accès basé sur les rôles (RBAC)
- CORS configuré
- Non-root user dans les conteneurs Docker
- Variables d'environnement pour les secrets

## 🐳 Commandes Docker Utiles

```bash
# Démarrer l'application
docker compose up --build

# Arrêter l'application
docker compose down

# Voir les logs
docker logs orderops_api
docker logs orderops_frontend

# Logs en temps réel
docker logs -f orderops_api

# Nettoyer les volumes
docker compose down -v
```

## 📊 Architecture

### Diagramme de flux

```
Frontend (React)
      ↓
Nginx (Reverse Proxy)
      ↓
FastAPI Backend
      ↓
PostgreSQL Database
      ↓
Redis Cache
```

## 🎯 Fonctionnalités Avancées

- ✅ Modales pour CRUD
- ✅ Recherche et filtrage en temps réel
- ✅ Alertes de stock automatiques
- ✅ Génération de références uniques
- ✅ Persistance du state utilisateur (localStorage)
- ✅ Notifications toast
- ✅ Conversion de devises avec cache Redis
- ✅ Graphiques de revenus
- ✅ Export de données

## 📈 Performance

- Connection pooling PostgreSQL
- Cache Redis pour les taux de change
- Indexes sur colonnes fréquentes
- Multi-stage Docker build
- Vite bundling optimisé
- Gzip compression via Nginx

## 🐛 Débogage

### Logs du backend
```bash
docker logs -f orderops_api
```

### Logs du frontend
```bash
docker logs -f orderops_frontend
```

### Accéder à la base de données
```bash
docker exec -it orderops_db psql -U orderuser -d orderdevops
```

### Accéder à Redis
```bash
docker exec -it orderops_redis redis-cli
```

## 🤝 Contribution

Les contributions sont bienvenues ! Pour contribuer :

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add AmazingFeature'`)
4. Pushez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**[Votre Nom]**
- Email: [votre-email@example.com]
- GitHub: [@votre-username](https://github.com/votre-username)

## 📞 Support

Pour toute question ou problème, ouvrez une [issue](https://github.com/votre-username/orderops/issues) sur GitHub.

## 🙏 Remerciements

- FastAPI pour le framework backend
- React pour le framework frontend
- Docker pour la containerisation
- PostgreSQL et Redis pour les bases de données

---

**Version** : 1.0.0  
**Dernière mise à jour** : 2026  
**Statut** : ✅ Fonctionnel et prêt pour la production
