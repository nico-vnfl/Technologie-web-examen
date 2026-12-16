# Gabarit examen — Next.js + Tailwind + Drizzle + PostgreSQL + Docker

CRUD complet d'exemple (« articles ») à renommer selon l'énoncé :
liste sur `/`, création `/blog/new`, détail `/blog/[id]`, modification `/blog/[id]/edit`, + auth (connexion / inscription).

---

## 0. Créer le repo d'examen à partir du gabarit

1. **github.com → New repository** → nom (ex. `examen-web`) → **Public** → ne rien cocher (pas de README) → **Create**.
2. **PowerShell** :

```powershell
cd "C:\Users\nicol\OneDrive - ECAM\3BA_Technologies_web"
git clone https://github.com/nico-vnfl/gabarit-examen.git examen-web
cd examen-web
git remote set-url origin https://github.com/nico-vnfl/examen-web.git
git push -u origin main
npm install
Copy-Item .env.example .env
code .
```

3. **Lancer en local** (Docker Desktop ouvert ; si un autre projet utilise le port 5432 : `docker compose down` dans son dossier) :

```powershell
docker compose up -d db
npx drizzle-kit push
npm run dev
```

→ http://localhost:3000

---

## 1. Les fichiers => faire l'étape 4 avant pour avoir le review

| Ne pas toucher                                                                     | Rôle                                   |
| ---------------------------------------------------------------------------------- | -------------------------------------- |
| `Dockerfile`, `docker-entrypoint.sh`, `scripts/migrate.mjs`                        | image Docker + migrations au démarrage |
| `docker-compose.yml`                                                               | DB + app (ports sur `127.0.0.1`)       |
| `db/index.ts`, `drizzle.config.ts`, `next.config.ts`                               | configuration                          |
| `app/api/health/route.ts`                                                          | test de santé (Docker)                 |
| `.github/`, `deploy/`, `docker-compose.prod.yml`                                   | CI/CD du cours (pas utilisé à l'exam)  |
| `.gitignore`, `.dockerignore`, `.prettierignore`, `.gitattributes`, `.env.example` | configuration                          |
| `app/components/Button.tsx`, `Field.tsx`                                           | composants réutilisables               |

| À adapter                                 | Quoi                                     |
| ----------------------------------------- | ---------------------------------------- |
| `db/schema.ts`                            | nom de la table + colonnes               |
| `app/lib/blog.ts`                         | champs lus dans `form.get(...)`          |
| `app/components/ArticleForm.tsx`          | un champ par colonne (formulaire unique) |
| `app/components/ArticleEntry.tsx`         | carte (liste + détail)                   |
| `app/page.tsx`                            | liste : colonnes affichées               |
| `app/blog/new`, `[id]`, `[id]/edit`       | textes, colonnes affichées               |
| `app/components/Navbar.tsx`, `Footer.tsx` | liens + textes                           |
| `app/layout.tsx`                          | `title` et `description` (nom du site)   |

Pas d'authentification dans l'énoncé → **supprimer** `app/lib/auth.ts`, `app/login/`, `app/register/`, `usersTable` (schema), les liens Connexion / Inscription (Navbar), la ligne `SECRET` (`.env.example`).

---

## 2. Adapter à l'énoncé (dans l'ordre)

1. **Renommer** : `Ctrl + Shift + H`, cocher **Respecter la casse** (`Aa`), « fichiers à inclure » : `app, db`, du plus long au plus court (ex. « livre ») :
   `ArticleEntry` → `LivreEntry` · `ArticleForm` → `LivreForm` · `Articles` → `Livres` · `Article` → `Livre` · `articles` → `livres` · `article` → `livre` · `blog` → `livres`
   ⚠️ Remettre `<article>` et `</article>` (balise HTML) dans `LivreEntry.tsx`.
2. **Renommer les fichiers / dossiers** : `app/blog/` → `app/livres/`, `app/lib/blog.ts` → `livres.ts`, `ArticleEntry.tsx`, `ArticleForm.tsx`. Adapter les routes à l'énoncé (ex. `/books/[id]/edit` → dossiers `app/books/[id]/edit`).
3. **`db/schema.ts`** : colonnes, puis `npx drizzle-kit push`.
4. **`app/lib/…ts`** : lire chaque champ dans `createX` et `editX` (`form.get("nom")` = `name="nom"`).
5. **Formulaire** (`…Form.tsx`) : un champ par colonne + `defaultValue={x?.colonne}`.
6. **Affichage** : colonnes dans la liste (`app/page.tsx`) et le détail.
7. **Textes** : Navbar, titres `<h1>`, boutons, `title` du layout, accueil.
8. Tester : créer, liste, détail, modifier (visible en liste **et** détail), supprimer.

Rappels :

- Page qui lit la DB ou `params` → `export const instant = false;` ; la **liste** garde `await connection();`
- Après chaque écriture → `revalidatePath("/")` (+ `revalidatePath("/x/" + id)` après une modification)
- Nombre → `Number(form.get("prix"))` · case à cocher → `form.get("done") === "on"` · date → `x.createdAt.toLocaleDateString("fr-BE")`
- Texte long → `whitespace-pre-wrap wrap-break-word`
- Naviguer = `<Link>` ; action = `<button>` dans un `<form>` ; jamais de bouton dans un lien
- Interdit : `"use client"`, hooks (`useState`…), `onClick`, `db.query`, `sql.raw`, `dangerouslySetInnerHTML`, `NEXT_PUBLIC_` pour un secret

---

## 3. Avant de rendre

1. **Nettoyer** :
   - `Ctrl + Shift + F` → `EXAM` → supprimer tous ces commentaires
   - chercher `article`, `Article`, `blog`, `Gabarit` → plus aucun résultat (sauf `<article>`)
   - imports inutilisés (grisés dans VS Code) → supprimer
   - remplacer ce README par :

     ```md
     # Ma Bibliothèque

     cp .env.example .env (compléter), puis docker compose up --build → http://localhost:3000
     ```

2. **Migrations** (schéma final) : supprimer le dossier dans `drizzle/`, puis `npm run db:generate` → ouvrir le `migration.sql` : bonne table, bonnes colonnes.
3. **Vérifications** (tout doit passer, `git grep` ne doit rien afficher) :

```powershell
npm run format
npx prettier --check .
npm run lint
npm run typecheck
git grep -n "use client\|useState\|useEffect\|db.query\|sql.raw\|dangerously\|NEXT_PUBLIC"
```

4. **Test comme le prof** (`-v` vide la DB de dev, sinon les migrations entrent en conflit avec `drizzle-kit push`) :

```powershell
docker compose down -v
docker compose up --build
```

→ http://localhost:3000 : tout le CRUD. Puis `Ctrl + C` et `docker compose down`.

5. **Envoyer** :

```powershell
git add .
git status
git commit -m "Ma Bibliothèque"
git push
git log --all -- .env
```

`git status` : pas de `.env` (seulement `.env.example`). `git log --all -- .env` : n'affiche rien.

---

## 4. Déploiement sur la VM

Connexion **PuTTY** : Host `pat.infolab.ecam.be`, Port `62212`, login `student-admin`.
Coller dans PuTTY / nano = **clic droit**. Accès au site : `https://pat.infolab.ecam.be:64312` (HTTPS) ou `http://pat.infolab.ecam.be:60812` (HTTP).

### 4.1 Préparation de la VM — une seule fois (déjà faite)

À refaire uniquement sur une nouvelle VM.

**Docker** :

```bash
docker --version
docker compose version
```

Si « command not found » :

```bash
sudo apt update
sudo apt install -y docker.io docker-compose-v2 git
```

**Docker sans sudo** (groupe docker), puis se reconnecter :

```bash
sudo usermod -aG docker student-admin
exit
```

Après reconnexion : `docker ps` doit afficher un tableau (pas « permission denied »).

**Apache = reverse proxy HTTPS** vers l'app (`127.0.0.1:3000`) :

```bash
sudo a2enmod proxy proxy_http ssl headers
sudo nano /etc/apache2/sites-available/app.conf
```

Contenu de `app.conf` :

```apache
<VirtualHost *:80>
    ServerName pat.infolab.ecam.be
    ProxyPreserveHost On
    ProxyPass        / http://127.0.0.1:3000/
    ProxyPassReverse / http://127.0.0.1:3000/
</VirtualHost>

<VirtualHost *:443>
    ServerName pat.infolab.ecam.be
    SSLEngine on
    SSLCertificateFile    /etc/ssl/certs/ssl-cert-snakeoil.pem
    SSLCertificateKeyFile /etc/ssl/private/ssl-cert-snakeoil.key
    ProxyPreserveHost On
    RequestHeader set X-Forwarded-Proto "https"
    ProxyPass        / http://127.0.0.1:3000/
    ProxyPassReverse / http://127.0.0.1:3000/
</VirtualHost>
```

`ProxyPreserveHost On` est obligatoire : sans lui, Next refuse les formulaires (Server Actions).

Désactiver les anciens sites (tous sauf `app.conf`), activer le nouveau :

```bash
ls /etc/apache2/sites-enabled/
sudo a2dissite 000-default.conf
sudo a2ensite app.conf
sudo apache2ctl configtest
sudo systemctl restart apache2
```

`configtest` doit afficher **Syntax OK**.

**Pare-feu** (SSH **avant** `enable`, sinon on perd la connexion) :

```bash
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
sudo ufw status
```

### 4.2 Le jour de l'examen

**1. Arrêter le projet précédent** (libère les ports 3000 et 5432) :

```bash
docker ps
cd ~/NOM-DU-DOSSIER-PRECEDENT
docker compose down
cd ~
```

**2. Récupérer le projet** :

```bash
git clone https://github.com/nico-vnfl/examen-web.git
cd examen-web
```

**3. Créer le `.env`** :

```bash
cp .env.example .env
nano .env
chmod 600 .env
```

Dans nano : changer `change_me` par un vrai mot de passe dans `POSTGRES_PASSWORD` **et** `DATABASE_URL` (et `SECRET` si auth). `Ctrl+O`, Entrée, `Ctrl+X`. `chmod 600` : `.env` lisible par moi seul.

**4. Lancer** (quelques minutes) :

```bash
docker compose up -d --build
```

**5. Vérifier** :

```bash
docker compose ps
curl http://127.0.0.1:3000/api/health
```

`app` et `db` : **Up (healthy)**. `curl` : `{"status":"ok","database":"connected"}`.

**6. Navigateur** : `https://pat.infolab.ecam.be:64312` → avertissement « non sécurisé » normal (certificat auto-signé) → Continuer → tester tout le CRUD.

### 4.3 Mettre à jour après un `git push` depuis le PC

```bash
cd ~/examen-web
git pull
docker compose up -d --build
```

Si le dossier `drizzle/` a été régénéré depuis le premier déploiement (schéma changé) → vider la base puis relancer (les données sont perdues) :

```bash
docker compose down -v
docker compose up -d --build
```

### 4.4 Dépannage +>>>>>> modifier le readme

| Problème                              | Commande / solution                                                             |
| ------------------------------------- | ------------------------------------------------------------------------------- |
| Voir ce qui ne va pas                 | `docker compose ps` puis `docker compose logs app` (ou `logs db`)               |
| Erreur 503 dans le navigateur         | l'app ne tourne pas → `docker compose ps`, `docker compose logs app`            |
| `relation "..." does not exist`       | `drizzle/` pas régénéré → étape 3.2 sur le PC, push, puis 4.3                   |
| `port is already allocated`           | `docker ps` → `docker stop <nom>` (ancien projet)                               |
| `permission denied ... docker.sock`   | se reconnecter (groupe docker) ou `sudo docker ...`                             |
| `POSTGRES_PASSWORD` manquant          | pas de `.env` dans le dossier → étape 4.2.3                                     |
| `password authentication failed`      | mot de passe changé après le 1er lancement → `docker compose down -v`, relancer |
| Le build s'arrête (npm, Google Fonts) | relancer `docker compose up -d --build` (réseau)                                |
| Apache ne redémarre pas               | `sudo apache2ctl configtest` → ligne fautive                                    |
| Ancien site des TP affiché            | `ls /etc/apache2/sites-enabled/` → `sudo a2dissite ...` puis restart            |
| Le formulaire ne fait rien en HTTPS   | `ProxyPreserveHost On` manquant dans `app.conf`                                 |
