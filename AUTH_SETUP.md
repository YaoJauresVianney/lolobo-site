# Configuration de l'authentification Supabase

## ✅ Fichiers créés

### Configuration
- `src/lib/supabase.js` - Client Supabase
- `.env.example` - Template des variables d'environnement

### Pages
- `src/pages/Home.jsx` - Page d'accueil (ancien contenu de App.jsx)
- `src/pages/Admin/Login.jsx` - Page de connexion admin
- `src/pages/Admin/Dashboard.jsx` - Dashboard admin avec logout

### Composants
- `src/components/ProtectedRoute.jsx` - Route protégée pour l'authentification

### Routing
- `src/App.jsx` - Configuration React Router avec routes d'authentification

## 🔧 Configuration requise

### 1. Créer un fichier `.env` à la racine du projet

```env
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_ANON_KEY=votre_cle_anon_supabase
```

### 2. Obtenir vos credentials Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un projet ou utilisez un projet existant
3. Dans les paramètres du projet (Settings > API):
   - Copiez l'**URL** du projet
   - Copiez la clé **anon/public**

### 3. Créer un utilisateur admin dans Supabase

1. Dans votre projet Supabase, allez dans **Authentication** > **Users**
2. Cliquez sur **Add user** > **Create new user**
3. Entrez un email et un mot de passe
4. Confirmez la création

## 🚀 Routes disponibles

- `/` - Page d'accueil publique
- `/login` - Page de connexion admin
- `/admin` - Dashboard admin (protégé)

## 🔒 Fonctionnalités

### Page Login (`/login`)
- Formulaire email/password
- Validation des champs
- Messages d'erreur
- Redirection vers `/admin` après connexion réussie

### Protected Route
- Vérifie la session utilisateur
- Redirection automatique vers `/login` si non connecté
- Écoute les changements d'état d'authentification
- Écran de chargement pendant la vérification

### Dashboard (`/admin`)
- Accessible uniquement si connecté
- Bouton de déconnexion
- Redirection vers `/login` après déconnexion

## 🧪 Test du système

1. Démarrez le serveur de développement:
```bash
npm run dev
```

2. Testez les scénarios suivants:
   - ✅ Accédez à `/admin` sans être connecté → redirection vers `/login`
   - ✅ Connectez-vous avec les credentials Supabase
   - ✅ Vérifiez l'accès au dashboard après connexion
   - ✅ Déconnectez-vous → redirection vers `/login`
   - ✅ Essayez d'accéder à `/admin` après déconnexion → redirection vers `/login`

## 📝 Notes importantes

- Les credentials Supabase ne doivent **JAMAIS** être committés dans Git
- Le fichier `.env` est déjà dans `.gitignore`
- Utilisez `.env.example` comme référence pour les autres développeurs
- La clé `anon/public` est sécurisée pour être utilisée côté client
