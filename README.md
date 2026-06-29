# Complaint Management Platform — Frontend

Frontend Angular/Ionic d'une plateforme web et mobile de gestion de réclamations liées au contenu audiovisuel.

🔗 **Backend (Spring Boot)** : [complaint-management-backend](https://github.com/BadreMs/complaint-management-backend) — voir ce repo pour la présentation complète du projet, l'architecture et le détail des fonctionnalités.

## Stack technique

- **Framework** : Angular, Ionic
- **Tests** : Jasmine/Karma (`.spec.ts`)

## Fonctionnalités principales

- Authentification (connexion utilisateur)
- Tableau de bord (dashboard) de suivi des réclamations
- Création et liste des réclamations
- Interface web et mobile (Ionic)

## Lancement local

### Prérequis

- Node.js
- Angular CLI

### Installation

```bash
npm install
```

### Démarrer l'application

```bash
ng serve
```

L'application est accessible sur `http://localhost:4200`.

> ⚠️ Le backend (API REST) doit être lancé en parallèle — voir le [repo backend](https://github.com/BadreMs/complaint-management-backend) pour les instructions.

### Lancer les tests

```bash
ng test
```
