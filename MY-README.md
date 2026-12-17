# Suivi de stages

Application React pour suivre ses candidatures de stage. Chaque candidature est une carte, rangée dans une colonne selon son statut.

## Lancer le projet

```
npm install
npm run dev
```

Ouvrir ensuite l'adresse affichée dans le terminal (en général `http://localhost:5173`).

## Fonctionnalités

- Tableau de 5 colonnes : À postuler, Envoyée, Entretien, Acceptée, Refusée
- Nombre de candidatures au total et par colonne
- Formulaire d'ajout avec vérification des champs (entreprise et poste obligatoires, date d'envoi, lien)
- Navigation entre les pages Tableau, Ajouter et Statistiques
- Sauvegarde dans le navigateur : les candidatures restent après un rechargement de la page

### À venir

- Changer le statut d'une candidature, voir ses détails, la supprimer
- Alerte de relance après 10 jours sans réponse
- Recherche par entreprise et filtre par domaine
- Page Statistiques

## Structure

```
src/
├── main.jsx                 point d'entrée
├── App.jsx                  état principal et choix de la page
├── index.css                couleurs et styles communs
├── constants.js             statuts, domaines, délai de relance
├── exampleStages.json       candidatures d'exemple
└── components/
    ├── Layout/
    │   ├── Header/          boutons de navigation
    │   ├── Column/          une colonne du tableau
    │   └── StageCard/       une carte de candidature
    └── Pages/
        ├── Stages/          page Tableau
        └── AddForm/         page Ajouter
```

Chaque composant a son dossier, avec son fichier `.jsx` et son fichier `.css`.

### Composants

```
App
├── Header
├── Stages
│   └── Column
│       └── StageCard
└── AddForm
```

## Nouvelles notions utilisées

- `localStorage` pour garder les données dans le navigateur
- `JSON.stringify` et `JSON.parse` pour convertir la liste en texte, et le texte en liste
- Champs `<select>`, `<textarea>` et `<input type="date">` contrôlés par React
- Exports nommés (`export const STATUSES`)
- `crypto.randomUUID()` pour donner un identifiant unique à chaque candidature
