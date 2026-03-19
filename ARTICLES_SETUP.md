# Configuration du système CRUD Articles

## ✅ Fichiers créés

### Service
- `src/services/articles.js` - Fonctions CRUD pour les articles

### Pages Admin
- `src/pages/Admin/Articles.jsx` - Liste des articles avec actions
- `src/pages/Admin/CreateArticle.jsx` - Création d'article
- `src/pages/Admin/EditArticle.jsx` - Modification d'article

### Routing
- `src/App.jsx` - Routes articles ajoutées
- `src/pages/Admin/Dashboard.jsx` - Lien vers gestion articles

## 🗄️ Structure de la table Supabase

### Table: `articles`

```sql
CREATE TABLE articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  content TEXT NOT NULL,
  image TEXT,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour améliorer les performances
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_published ON articles(published);
CREATE INDEX idx_articles_created_at ON articles(created_at DESC);
```

### Colonnes:
- **id** (uuid) - Identifiant unique auto-généré
- **title** (text) - Titre de l'article
- **slug** (text) - URL-friendly, unique
- **content** (text) - Contenu de l'article
- **image** (text) - URL de l'image (optionnel)
- **published** (boolean) - Statut de publication
- **created_at** (timestamp) - Date de création

## 🔧 Configuration Supabase

### 1. Créer la table dans Supabase

1. Allez dans votre projet Supabase
2. Ouvrez **SQL Editor**
3. Exécutez le script SQL ci-dessus
4. Vérifiez que la table est créée dans **Table Editor**

### 2. Configurer les permissions (RLS)

Par défaut, activez Row Level Security:

```sql
-- Activer RLS
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

-- Politique pour lecture publique (optionnel)
CREATE POLICY "Articles publics lisibles par tous"
ON articles FOR SELECT
USING (published = true);

-- Politique pour admin (lecture/écriture complète)
CREATE POLICY "Admin accès complet"
ON articles FOR ALL
USING (auth.role() = 'authenticated');
```

**Note:** Pour un accès admin complet, vous pouvez désactiver temporairement RLS:
```sql
ALTER TABLE articles DISABLE ROW LEVEL SECURITY;
```

## 🚀 Routes disponibles

### Routes Admin (protégées)
- `/admin/articles` - Liste des articles
- `/admin/articles/create` - Créer un article
- `/admin/articles/edit/:id` - Modifier un article

## 📋 Fonctionnalités CRUD

### Service Articles (`src/services/articles.js`)

**Fonctions disponibles:**

```javascript
// Récupérer tous les articles (triés par date)
getArticles()

// Récupérer un article par slug
getArticleBySlug(slug)

// Récupérer un article par ID
getArticleById(id)

// Créer un article
createArticle(articleData)

// Mettre à jour un article
updateArticle(id, articleData)

// Supprimer un article
deleteArticle(id)
```

### Page Liste Articles

**Fonctionnalités:**
- ✅ Affichage en tableau
- ✅ Statut publié/brouillon
- ✅ Date de création
- ✅ Actions: Modifier / Supprimer
- ✅ Confirmation avant suppression
- ✅ Lien vers création

### Page Création

**Fonctionnalités:**
- ✅ Formulaire complet
- ✅ Génération automatique du slug
- ✅ Validation des champs
- ✅ Toggle publié/brouillon
- ✅ Messages d'erreur
- ✅ Redirection après création

### Page Modification

**Fonctionnalités:**
- ✅ Chargement des données existantes
- ✅ Formulaire pré-rempli
- ✅ Génération de slug
- ✅ Sauvegarde des modifications
- ✅ Messages d'erreur

## 🧪 Test du système

### 1. Vérifier la table Supabase
```bash
# Dans Supabase SQL Editor
SELECT * FROM articles;
```

### 2. Tester la création
1. Connectez-vous à `/login`
2. Accédez au Dashboard `/admin`
3. Cliquez sur "Articles"
4. Créez un nouvel article
5. Vérifiez dans Supabase que l'article est créé

### 3. Tester la modification
1. Cliquez sur "Modifier" sur un article
2. Modifiez les champs
3. Enregistrez
4. Vérifiez les changements

### 4. Tester la suppression
1. Cliquez sur "Supprimer"
2. Confirmez
3. Vérifiez que l'article disparaît

### 5. Tester les statuts
- Créez un article en brouillon (published = false)
- Vérifiez le badge "Brouillon"
- Modifiez-le en "Publié"
- Vérifiez le badge "Publié"

## 📝 Utilisation

### Créer un article

```javascript
const newArticle = {
  title: "Mon premier article",
  slug: "mon-premier-article",
  content: "Contenu de l'article...",
  image: "https://example.com/image.jpg",
  published: true
}

await createArticle(newArticle)
```

### Modifier un article

```javascript
const updates = {
  title: "Titre modifié",
  published: true
}

await updateArticle(articleId, updates)
```

### Récupérer les articles

```javascript
// Tous les articles
const articles = await getArticles()

// Par slug
const article = await getArticleBySlug('mon-article')

// Par ID
const article = await getArticleById('uuid-here')
```

## 🎨 Personnalisation

### Ajouter des champs

Pour ajouter des champs (ex: auteur, catégorie):

1. **Modifier la table Supabase:**
```sql
ALTER TABLE articles ADD COLUMN author TEXT;
ALTER TABLE articles ADD COLUMN category TEXT;
```

2. **Mettre à jour les formulaires:**
- Ajouter les inputs dans `CreateArticle.jsx`
- Ajouter les inputs dans `EditArticle.jsx`

3. **Mettre à jour l'affichage:**
- Ajouter les colonnes dans `Articles.jsx`

### Ajouter l'upload d'images

Pour gérer l'upload d'images avec Supabase Storage:

1. Créer un bucket dans Supabase Storage
2. Ajouter un composant d'upload
3. Utiliser `supabase.storage.from('images').upload()`

## ⚠️ Notes importantes

- Les slugs doivent être uniques
- La génération de slug supprime les accents
- Les articles supprimés sont définitivement perdus
- Pensez à sauvegarder régulièrement
- RLS doit être configuré pour la production

## 🔒 Sécurité

- Toutes les routes admin sont protégées par `ProtectedRoute`
- Seuls les utilisateurs authentifiés peuvent accéder
- Configurez RLS sur Supabase pour plus de sécurité
- Ne committez jamais les credentials Supabase

## 📚 Prochaines étapes

**Améliorations possibles:**
- [ ] Upload d'images via Supabase Storage
- [ ] Éditeur de texte riche (TinyMCE, Quill)
- [ ] Catégories et tags
- [ ] Recherche et filtres
- [ ] Pagination
- [ ] Prévisualisation avant publication
- [ ] Gestion des brouillons
- [ ] Historique des modifications
