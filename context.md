Contexte du projet
Vous êtes deux développeurs freelances qui venez de décrocher un contrat ambitieux. Un entrepreneur marocain dans le e-commerce vous contacte avec une vision audacieuse : il veut transposer l’âme du souk marocain traditionnel dans le monde numérique. Ses clients adorent négocier, ressentir cette connexion personnelle avec un vendeur, marchander les prix et repartir avec le sentiment d’avoir fait une bonne affaire. Mais sa petite équipe ne peut plus suivre le volume de demandes qui affluent chaque jour, en français, en anglais et en arabe.

Votre mission est de construire un agent commercial propulsé par l’IA capable de faire ce que ses meilleurs vendeurs font, mais 24 heures sur 24, 7 jours sur 7, sans jamais perdre patience ni commettre d’erreur de calcul. L’agent doit connaître les produits, négocier les prix intelligemment selon des règles métier définies, traiter les commandes et communiquer naturellement dans la langue préférée du client. Chaque interaction doit paraître humaine, chaque négociation doit respecter les marges bénéficiaires, et chaque commande doit être suivie de la confirmation jusqu’à la livraison.

En tant que freelances, vous devez livrer rapidement et intelligemment. Vous choisissez une architecture légère sans backend classique : React.js pour le frontend, n8n comme moteur d’orchestration IA pour gérer toute la logique métier et les intégrations, Google Sheets comme base de données légère mais efficace que le propriétaire peut aussi consulter et gérer directement, et l’API gratuite de Gemini de Google comme modèle d’IA pour alimenter les conversations intelligentes. Pas de configuration de base de données complexe, pas de maintenance serveur, juste un pipeline propre et efficace de la conversation client à la commande confirmée.

Les enjeux sont réels : si l’agent se trompe dans un calcul de remise, l’entreprise perd de l’argent. S’il échoue à confirmer une commande, un client est perdu. S’il ne peut pas changer de langue en pleine conversation, tout un segment de marché est ignoré. Chaque fonctionnalité doit fonctionner de manière fiable, et chaque workflow doit être testé avant la mise en production.

Ce Dont On a Besoin
Une plateforme complète d’agent commercial IA avec :

Agent Conversationnel IA : Négociation en langage naturel en français, anglais et arabe, propulsé par l’API gratuite de Gemini.
Gestion du Catalogue Produits : Recherche en temps réel de l’inventaire et vérification de la disponibilité via Google Sheets.
Moteur de Négociation Intelligent : Négociation automatisée des prix avec règles métier configurables, remises et contre-offres.
Traitement des Commandes : Gestion complète des commandes, du panier à la confirmation avec notifications automatisées.
Support Multilingue : Détection automatique de la langue et basculement fluide pendant les conversations.
Notifications Automatisées : Emails de confirmation, factures et mises à jour d’expédition.
Stack Technique
React.js: Framework frontend pour construire l’interface de chat client et le tableau de bord administrateur.

n8n: Plateforme d’automatisation de workflows open-source servant d’orchestrateur pour l’agent IA. Gère la logique conversationnelle, les intégrations API et les règles métier.

Google Sheets: Base de données légère pour stocker les produits, l’inventaire, les commandes et les données clients. Accessible via l’API Google Sheets à travers n8n.

Gemini API (Gratuit): Modèle d’IA de Google (version gratuite) pour l’intelligence conversationnelle : compréhension du langage naturel, négociation et réponses multilingues.

Gmail / SMTP: Service email pour l’envoi des confirmations de commande, factures et notifications d’expédition via les workflows n8n.

Tailwind CSS: Framework CSS utilitaire pour le design de l’interface React avec un rendu moderne et professionnel.


Résumé du Flux Technique

Client → React → Webhook n8n → Lecture Google Sheets → Prompt Gemini → Réponse → React → Client

Pour chaque commande confirmée :

n8n → Écriture Commande (Sheets) → Mise à jour Stock (Sheets) → Mise à jour Client (Sheets) → Email Confirmation (Gmail) → Notification Admin



Page d'Accueil (Publique)
Page de présentation avec section hero expliquant le concept de l'agent commercial IA, un aperçu des produits phares récupérés depuis Google Sheets, et des boutons CTA « Commencer vos achats » et « Parcourir les produits ».

Catalogue Produits (Publique)
Grille responsive affichant tous les produits avec images, prix, catégories et badges de disponibilité (En stock, Stock faible, Rupture). Inclut une barre de recherche, des filtres par catégorie et un bouton « Demander à l'agent » sur chaque carte.

Interface de Chat (Publique)
Page principale de conversation avec l'agent IA. Contient la fenêtre de chat avec bulles de messages, les cartes produits intégrées dans la conversation, un panneau latéral récapitulatif du panier avec les prix négociés, et le dialogue de confirmation de commande.

Suivi de Commande (Publique)
Formulaire simple où le client saisit son numéro de référence et son email. Affiche une timeline visuelle du statut (Confirmée → En traitement → Expédiée → Livrée) avec les détails complets de la commande.



Webhook POST /chat

└── AI Agent (Gemini - Mode ReAct)

├── Rechercher Produit (Google Sheets)

├── Vérifier Stock (Google Sheets)

├── Calculer Prix Négocié (Code)

├── Créer Commande (Google Sheets)

├── Mettre à Jour Stock (Google Sheets)

├── Suivi Commande (Google Sheets)

├── Envoyer Email Confirmation (Gmail)

├── Gérer Produits CRUD (Google Sheets)

└── Alertes Stock Faible (Google Sheets)

└── Sauvegarder Conversation (Google Sheets)

└── Répondre au Frontend



Modalités pédagogiques
Travail: Équipe de 2 développeurs.

Durée de travail: 5 jours Date de lancement du brief : 16/02/2026 à 10:00 Date limite de soumission: 20/02/2026 à 17:00

Modalités d'évaluation
Vous présenterez votre travail pendant 10 minutes : 
- 10 minutes : Démonstration du jeu. 
- 10 minutes : Explication du code.
- 5 minutes de QCM.
Livrables
Code Source : Repository GitHub avec l'application complète (React.js + n8n workflows + Google Sheets). Inclure le fichier de configuration des workflows n8n exporté en JSON.
Documentation Technique : README.md avec instructions d'installation, guide des variables d'environnement (clés API Gemini, identifiants Google Sheets), et schéma d'architecture du système.
Workflows n8n : Fichiers JSON exportés des workflows (conversation IA, gestion commandes, notifications email) prêts à être importés.
Google Sheets Template : Modèle structuré avec les feuilles Produits, Commandes et Clients, prêt à l'emploi.
Déploiement : Application React déployée (Vercel/Netlify), instance n8n opérationnelle, et Google Sheets connecté avec l'API Gemini fonctionnelle.
Présentation : Support PDF/PowerPoint avec démonstration live du workflow complet (Conversation → Négociation → Commande → Notification).
Critères de performance
Fluidité Conversationnelle : L'agent doit maintenir une conversation naturelle et cohérente, avec un temps de réponse inférieur à 3 secondes via les workflows n8n et l'API Gemini.
Précision de la Négociation : L'agent respecte systématiquement les règles métier (prix minimum, seuils de remise, marges bénéficiaires) sans jamais vendre en dessous du prix plancher défini dans Google Sheets.
Support Multilingue : Détection correcte de la langue du client et basculement fluide entre français, anglais et arabe sans perte de contexte conversationnel.
Fiabilité des Commandes : Chaque commande confirmée doit être correctement enregistrée dans Google Sheets avec mise à jour automatique du stock et envoi de l'email de confirmation.
Orchestration n8n : Les workflows doivent être modulaires, bien organisés et gérer les erreurs proprement (API indisponible, stock épuisé, données invalides).
Qualité du Prompting : Capacité à structurer des prompts Gemini efficaces qui intègrent les règles métier, le contexte produit et les limites de négociation pour des réponses pertinentes.
Expérience Utilisateur : Interface React responsive, intuitive avec indicateurs de chargement, historique de conversation et affichage clair des produits et statuts de commande.