# Configuration de l'Upload d'Images avec Supabase Storage

## ✅ Fichiers créés/modifiés

### Composant
- `src/components/ImageUpload.jsx` - Composant d'upload d'images

### Pages mises à jour
- `src/pages/Admin/CreateArticle.jsx` - Upload d'image intégré
- `src/pages/Admin/EditArticle.jsx` - Upload d'image intégré

## 🗄️ Configuration Supabase Storage

### 1. Créer le bucket "images"

Dans votre projet Supabase:

1. Allez dans **Storage** dans le menu latéral
2. Cliquez sur **New bucket**
3. Nom du bucket: `images`
4. **Public bucket**: ✅ Cochez cette option (pour accès public aux images)
5. Cliquez sur **Create bucket**

### 2. Configurer les permissions du bucket

Le bucket doit être public pour que les images soient accessibles:

**Option A: Via l'interface Supabase**
1. Cliquez sur le bucket `images`
2. Allez dans **Policies**
3. Créez une politique pour permettre:
   - **SELECT** (lecture) pour tous
   - **INSERT** (upload) pour les utilisateurs authentifiés
   - **DELETE** pour les utilisateurs authentifiés

**Option B: Via SQL**

```sql
-- Politique de lecture publique
CREATE POLICY "Images publiques lisibles par tous"
ON storage.objects FOR SELECT
USING (bucket_id = 'images');

-- Politique d'upload pour utilisateurs authentifiés
CREATE POLICY "Utilisateurs authentifiés peuvent uploader"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'images');

-- Politique de suppression pour utilisateurs authentifiés
CREATE POLICY "Utilisateurs authentifiés peuvent supprimer"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'images');
```

### 3. Structure des fichiers

Les images sont stockées dans:
```
images/
  └── articles/
      ├── abc123-1234567890.jpg
      ├── def456-1234567891.png
      └── ...
```

## 🎨 Fonctionnalités du composant ImageUpload

### Caractéristiques
- ✅ Upload par clic ou glisser-déposer
- ✅ Prévisualisation de l'image
- ✅ Validation du type de fichier (images uniquement)
- ✅ Limite de taille: 5MB
- ✅ Génération automatique de noms uniques
- ✅ Suppression d'image
- ✅ Messages d'erreur clairs
- ✅ Indicateur de chargement

### Formats supportés
- PNG
- JPG/JPEG
- GIF
- WebP
- SVG
- Tous les formats image standards

### Utilisation

```jsx
import ImageUpload from '../../components/ImageUpload'

<ImageUpload
  currentImage={formData.image}
  onImageUploaded={(url) => setFormData(prev => ({ ...prev, image: url }))}
/>
```

## 🧪 Test du système

### 1. Vérifier le bucket Supabase
1. Allez dans **Storage** > **images**
2. Vérifiez que le bucket est **public**
3. Vérifiez les politiques d'accès

### 2. Tester l'upload
1. Connectez-vous à `/login`
2. Allez dans `/admin/articles/create`
3. Cliquez sur la zone d'upload ou glissez une image
4. Vérifiez la prévisualisation
5. Créez l'article
6. Vérifiez dans Supabase Storage que l'image est uploadée

### 3. Tester la modification
1. Modifiez un article existant
2. Changez l'image
3. Vérifiez que la nouvelle image s'affiche
4. Enregistrez et vérifiez

### 4. Tester la suppression
1. Cliquez sur le X rouge sur l'image
2. Vérifiez que la prévisualisation disparaît
3. L'image sera retirée de l'article

## 🔧 Fonctionnement technique

### Upload d'image

```javascript
const uploadImage = async (file) => {
  // 1. Génération d'un nom unique
  const fileName = `${Math.random()}-${Date.now()}.${ext}`
  const filePath = `articles/${fileName}`
  
  // 2. Upload vers Supabase Storage
  const { data } = await supabase.storage
    .from('images')
    .upload(filePath, file)
  
  // 3. Récupération de l'URL publique
  const { data: { publicUrl } } = supabase.storage
    .from('images')
    .getPublicUrl(filePath)
  
  // 4. Retour de l'URL
  return publicUrl
}
```

### Validation

- **Type de fichier**: Vérifie `file.type.startsWith('image/')`
- **Taille**: Maximum 5MB (5 * 1024 * 1024 bytes)
- **Erreurs**: Messages clairs pour l'utilisateur

## 📋 Avantages vs URL manuelle

### Avec Upload (actuel)
✅ Interface intuitive
✅ Glisser-déposer
✅ Prévisualisation immédiate
✅ Validation automatique
✅ Stockage centralisé
✅ Noms de fichiers uniques
✅ Pas de liens cassés

### Avec URL manuelle (ancien)
❌ Dépend de sources externes
❌ Risque de liens cassés
❌ Pas de prévisualisation
❌ Pas de validation
❌ Gestion manuelle

## 🎨 Personnalisation

### Changer la taille maximale

Dans `ImageUpload.jsx`:

```javascript
// Passer de 5MB à 10MB
if (file.size > 10 * 1024 * 1024) {
  setError('L\'image ne doit pas dépasser 10MB')
  return
}
```

### Ajouter des formats spécifiques

```javascript
const allowedTypes = ['image/jpeg', 'image/png', 'image/gif']
if (!allowedTypes.includes(file.type)) {
  setError('Format non supporté')
  return
}
```

### Changer le dossier de stockage

```javascript
// Au lieu de articles/
const filePath = `blog/${fileName}`
// ou
const filePath = `photos/${fileName}`
```

### Ajouter un crop/resize

Installez une librairie comme `react-image-crop`:

```bash
npm install react-image-crop
```

Puis intégrez-la dans le composant.

## 🔒 Sécurité

### Bonnes pratiques
- ✅ Validation côté client (type, taille)
- ✅ Noms de fichiers aléatoires (évite les conflits)
- ✅ Bucket public pour les images (nécessaire pour l'affichage)
- ✅ Authentification requise pour l'upload
- ✅ Politiques RLS configurées

### Améliorations possibles
- [ ] Compression d'images avant upload
- [ ] Génération de thumbnails
- [ ] Scan antivirus des fichiers
- [ ] Limitation du nombre d'uploads par utilisateur
- [ ] Nettoyage automatique des images non utilisées

## ⚠️ Notes importantes

1. **Bucket public**: Les images doivent être dans un bucket public pour être affichées sur le site
2. **Nettoyage**: Les images ne sont pas automatiquement supprimées quand un article est supprimé
3. **Stockage**: Surveillez l'utilisation du stockage dans Supabase
4. **Performance**: Les images sont servies directement depuis Supabase CDN

## 🚀 Prochaines étapes

**Améliorations suggérées:**
- [ ] Compression automatique des images
- [ ] Génération de plusieurs tailles (thumbnail, medium, large)
- [ ] Galerie d'images réutilisables
- [ ] Gestion des images orphelines
- [ ] Statistiques d'utilisation du stockage
- [ ] Upload multiple d'images
- [ ] Éditeur d'images intégré (crop, rotate, filters)

## 📚 Ressources

- [Supabase Storage Documentation](https://supabase.com/docs/guides/storage)
- [Storage Policies](https://supabase.com/docs/guides/storage/security/access-control)
- [File Upload Best Practices](https://supabase.com/docs/guides/storage/uploads)
