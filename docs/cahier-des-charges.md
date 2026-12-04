# Cahier des charges — SKY BAGGAGE SIGNATURE

**Création de site Internet et application mobile**

**Achat et revente de kilos de bagages inutilisés — Identification par QR code et suivi des bagages**

**Offre technique et financière**

- **Version :** 1.2
- **Date :** 25 novembre 2026
- **Statut :** Cahier des charges — Offre technique et financière

---

## Table des matières

- [Objet](#objet)
- [A. Spécifications techniques](#a-spécifications-techniques)
- [B. Ressources](#b-ressources)
- [C. Contenu du site et de l’application](#c-contenu-du-site-et-de-lapplication)
  - [1. Profils et habilitations](#1-profils-et-habilitations)
  - [2. Offres de kilos](#2-offres-de-kilos)
  - [3. Paiement et assurance](#3-paiement-et-assurance)
  - [4. QR code et acheminement](#4-qr-code-et-acheminement)
  - [5. Notifications](#5-notifications)
  - [6. Normes IATA et connexion aux compagnies (GDS / NDC)](#6-normes-iata-et-connexion-aux-compagnies-gds--ndc)
- [D. Aspect sécurité](#d-aspect-sécurité)
- [E. Évaluation technique](#e-évaluation-technique)
  - [1. Technologies à utiliser](#1-technologies-à-utiliser)
  - [2. Hébergement, domaine et sécurité](#2-hébergement-domaine-et-sécurité)
  - [3. Ressources humaines](#3-ressources-humaines)
- [F. Évaluation financière](#f-évaluation-financière)
  - [Frais récurrents d’exploitation](#frais-récurrents-dexploitation-payés-par-le-client-hors-total)
  - [Options phase 2](#options-phase-2-non-incluses-dans-le-total)
- [G. Planning de réalisation](#g-planning-de-réalisation)
- [H. Recette et décisions à valider](#h-recette-et-décisions-à-valider)
- [Validation du document](#validation-du-document)

---

## Objet

Ce document a pour objet de préciser les conditions de réalisation du site Internet responsive et des applications mobiles iOS et Android de **SKY BAGGAGE SIGNATURE** : une expérience premium permettant aux voyageurs d’acheter des kilos de bagages supplémentaires, de revendre leurs kilos inutilisés et de suivre l’acheminement de leurs bagages.

Le service porte sur les franchises et les services bagages. **Il ne comprend pas la vente de valises.**

---

## A. Spécifications techniques

Le site répondra aux standards actuels du World Wide Web Consortium (W3C) afin de garantir une compatibilité maximale avec les navigateurs récents : Google Chrome, Mozilla Firefox, Safari et Microsoft Edge.

Les applications seront publiées sur l’App Store (iOS) et le Google Play Store (Android).

### Supports à développer

| Support | Périmètre |
| --- | --- |
| Site responsive | Présentation, achat, revente, suivi, compte et assistance. |
| Applications iOS / Android | Parcours voyageurs adaptés aux smartphones. |
| Interface agents | Vérification, association des bagages, scan et événements autorisés. |
| Espace partenaires | Accès aux seules opérations du partenaire habilité. |
| Administration | Utilisateurs, offres, transactions, incidents et contenus. |

### Périmètre initial

Huit pays uniquement :

- Côte d’Ivoire
- Ghana
- Burkina Faso
- Sénégal
- Libéria
- Cameroun
- Angola
- Guinée équatoriale

Les aéroports précis de chaque pays seront sélectionnés et validés avant activation.

### Compte et données partagés

Une réservation effectuée sur le site doit être visible dans l’application. Les stocks de kilos, paiements, annonces et événements de suivi restent cohérents sur tous les supports.

### Langues

Français, anglais, espagnol et portugais sur :

- le site ;
- l’application ;
- les formulaires ;
- les messages d’erreur ;
- les confirmations ;
- les notifications ;
- l’aide.

Le choix de langue est mémorisé et modifiable à tout moment.

### Domaines couverts par la prestation

- Analyse conceptuelle et cadrage des règles commerciales.
- Conception des écrans (UI/UX) à partir des maquettes existantes.
- Développement du site, des applications, de l’administration et de l’interface agents.
- Intégrations : paiement, assurance, notifications (push, SMS, WhatsApp et e-mailing via Twilio) et données partenaires.
- Recette, mise en ligne et publication sur les stores.
- Formation des administrateurs et des agents.

---

## B. Ressources

SKY BAGGAGE SIGNATURE fournira sur support numérique :

- Son logo minimaliste et le dossier d’identité visuelle :
  - palette bleu foncé `#081F32` ;
  - doré `#C7A362` ;
  - ivoire `#F7F4EF` ;
  - typographies ;
  - pictogrammes.
- La maquette interactive de l’application et le kit développeurs (site et application).
- La liste des aéroports retenus dans les huit pays, les compagnies et trajets du lancement.
- Les règles commerciales : prix, commissions, versements vendeurs, annulations et remboursements.
- Les contrats et informations de l’assureur et du prestataire de paiement.
- Les textes (présentation, FAQ, conditions générales) dans les quatre langues.
- Les comptes d’hébergement (VPS), le nom de domaine, les comptes de paiement, de publication (stores) et de dépôt de code, ouverts à son nom et qui restent sous son contrôle.

Les maquettes existantes constituent la référence visuelle à reproduire. Toute modification importante de l’apparence ou du parcours sera présentée pour validation.

Les anciens prix, quantités, trajet Paris-Abidjan et noms de compagnie illustrés dans les maquettes ne définissent pas l’offre actuelle.

---

## C. Contenu du site et de l’application

Les pages comporteront du contenu statique et/ou dynamique.

### Menu

| Menus | Sous-menus | Description |
| --- | --- | --- |
| ACCUEIL | — | Présentation du service, prochain voyage, accès rapide aux services (bagages en plus, suivi) et statut du dernier bagage. |
| RÉSERVER (Acheter des kilos) | Recherche · Offres · Récapitulatif · Paiement | Le voyageur renseigne départ, arrivée, date, compagnie, classe, quantité et, si nécessaire, le numéro de vol. Seuls les aéroports activés des huit pays sont proposés. Parcours : éligibilité → offres → réservation temporaire → paiement → confirmation avec référence et justificatif. |
| REVENDRE MES KILOS | Publier une annonce · Mes annonces · Versements | Le vendeur indique son voyage, sa franchise disponible, ses justificatifs, le volume et le prix selon la politique retenue. Statuts : brouillon, en vérification, publiée, réservée, vendue, expirée, refusée ou annulée (motif conservé). |
| SUIVI | QR code · Statut du voyage | Affiche le QR code du bagage et la chronologie des événements (date, heure, source, lieu), avec la dernière mise à jour. |
| MES VOYAGES | En cours · Passés | Historique des achats, ventes et voyages ; accès au suivi de chaque bagage. |
| PROFIL | Compte · Notifications · Langue · Préférences | Inscription par e-mail et mot de passe, vérification, connexion, réinitialisation, coordonnées, choix de la langue, préférences de notification et demande de suppression du compte. |
| ASSISTANCE | FAQ · Contact · Déclaration · Réclamation | FAQ, contact support, demande liée à une réservation, déclaration de bagage non retrouvé, dépôt de justificatifs et suivi du dossier. |
| ESPACE AGENTS | Vérification · Scan · Événements | Vérification des réservations, association des bagages, scan QR et enregistrement des événements autorisés ; fonctionne sur téléphone, tablette et ordinateur. |
| ESPACE PARTENAIRES | — | Traitement des seules opérations du partenaire habilité. |
| ADMINISTRATION | Utilisateurs · Offres · Transactions · Contenus · Exports | Gestion des habilitations, vérification des annonces, trajets et offres éligibles, tarifs et commissions, réservations et paiements, incidents, remboursements, contenus en quatre langues, exports et journal des opérations sensibles. |

### 1. Profils et habilitations

| Profil | Droits principaux |
| --- | --- |
| Visiteur | Consulter les informations publiques. |
| Acheteur | Rechercher, acheter, payer et suivre ses bagages. |
| Vendeur | Proposer ses kilos et suivre annonces, ventes et versements. |
| Agent | Vérifier les dossiers et enregistrer les événements autorisés. |
| Partenaire | Traiter les opérations qui le concernent. |
| Support | Gérer les demandes avec des accès limités. |
| Administrateur | Superviser l’activité et configurer la plateforme. |

Un même compte peut acheter et revendre.

Les autorisations sont contrôlées côté serveur : un voyageur ne peut pas consulter le dossier d’un autre utilisateur.

La collecte de justificatifs est limitée au strict besoin défini avec les partenaires.

### 2. Offres de kilos

| Classe | Quantités proposées |
| --- | --- |
| Économique | 12 kg ou 23 kg |
| Business | 18 kg ou 32 kg |

Ces quantités paramètrent l’offre SKY BAGGAGE SIGNATURE. Leur disponibilité dépend des règles applicables au vol ; elles ne constituent pas des franchises universelles des compagnies.

La double vente d’un même volume doit être empêchée.

### 3. Paiement et assurance

| Ligne du récapitulatif | Affichage attendu |
| --- | --- |
| Kilos achetés | Quantité et prix. |
| Frais de service | Montant éventuel, présenté séparément. |
| Assurance bagage | 5 € par voyageur acheteur selon la règle prévue. |
| Taxes | Présentation selon le traitement fiscal validé. |
| Total à payer | Montant final effectivement débité. |

Exemple commercial : **23 kg à 69 € HT + 5 € d’assurance = 74 € avant toute taxe supplémentaire éventuellement applicable.**

L’assurance bagage est prévue comme obligatoire ; sa mise en service dépend de la validation du contrat et du dispositif de distribution. Garanties, exclusions, plafonds et procédure de déclaration sont présentés avant paiement, sans promesse d’indemnisation illimitée ou automatique.

#### Moyens de paiement souhaités

Via un prestataire spécialisé et son SDK :

- Cartes bancaires : CB, Visa, Mastercard et American Express.
- Portefeuilles numériques : Apple Pay et Google Pay.
- Klarna : offres et éligibilité à confirmer avec le prestataire.
- Autres moyens : architecture extensible pour ajouter des moyens locaux ou internationaux après validation.

Seules les méthodes activées et disponibles pour la transaction sont affichées.

Paiements réussis, refusés, interrompus ou en attente sont confirmés côté serveur ; doubles débits empêchés ; remboursements totaux ou partiels selon les règles validées ; transactions et versements vendeurs tracés.

### 4. QR code et acheminement

Au stand :

- vérifier la réservation ;
- associer un identifiant unique à chaque bagage ;
- apposer ou associer l’étiquette QR ;
- permettre au voyageur de scanner pour consulter son suivi.

Les mises à jour opérationnelles sont réservées aux agents et sources habilités. Une saisie manuelle du numéro est prévue si le code est illisible ou si l’accès caméra est refusé.

| Étape proposée | Événement attendu |
| --- | --- |
| Réservation confirmée | Achat validé. |
| Bagage enregistré | Prise en charge enregistrée. |
| Bagage chargé | Chargement confirmé par une source habilitée. |
| En acheminement | Transport en cours. |
| Arrivé à destination | Arrivée confirmée. |
| Disponible au retrait | Bagage prêt à être récupéré. |
| Remis au voyageur | Remise enregistrée. |

Le QR code identifie le bagage ; il ne le géolocalise pas et ne contient aucune donnée personnelle directement lisible.

Le suivi dépend des scans et données partenaires. Retard, incident, recherche en cours et clôture sont prévus ; les étapes définitives sont à confirmer avec les partenaires.

### 5. Notifications

| Événement | Canaux prévus |
| --- | --- |
| Achat confirmé | Application, push et e-mail. |
| Annonce publiée ou refusée | Application et e-mail. |
| Vente réalisée | Application, push et e-mail. |
| Étape du suivi / incident | Application et push ; e-mail selon paramétrage. |
| Retrait disponible | Application et push. |
| Remboursement / versement | Application et e-mail. |

Les SMS, messages WhatsApp et e-mails (transactionnels et campagnes) sont envoyés via Twilio : Twilio SMS, WhatsApp Business API et SendGrid.

Préférences utilisateur, désinscription, historique des envois et prévention des doublons sont prévus.

### 6. Normes IATA et connexion aux compagnies (GDS / NDC)

Analyse des systèmes du secteur aérien et de leur utilité pour SKY BAGGAGE SIGNATURE :

| Système | À quoi il sert | Décision pour le projet |
| --- | --- | --- |
| GDS (Sabre, Amadeus, Travelport) | Réservation et émission de billets par les agences accréditées IATA. | Non nécessaire au lancement : la plateforme ne vend pas de billets. Exige une accréditation et des contrats lourds. |
| IATA NDC via agrégateur certifié (ex. Duffel) | Achat direct auprès des compagnies de bagages supplémentaires rattachés au billet du voyageur. | Option phase 2 : seule voie officielle pour acheter de vrais kilos chez la compagnie, sans accréditation IATA propre. Couverture des compagnies africaines à vérifier. |
| Étiquette bagage IATA (n° à 10 chiffres) et messages BSM | Identifiant officiel du bagage, imprimé par la compagnie à l’enregistrement. | Inclus dès le lancement : le numéro d’étiquette IATA est saisi et rattaché au QR code SKY BAGGAGE. |
| Suivi IATA Résolution 753 via SITA (Bag Journey, WorldTracer) | Événements de suivi réels (enregistrement, chargement, transfert, arrivée) et recherche des bagages égarés. | Option phase 2 : accès aux API SITA uniquement avec l’autorisation d’une compagnie partenaire. |

**Conclusion :** aucun GDS n’est à intégrer. Le lancement repose sur le QR code SKY BAGGAGE relié au numéro d’étiquette IATA et sur les scans des agents. Les connexions NDC et SITA sont proposées en options, à activer après accord avec les compagnies.

> **Point d’attention :** la franchise bagage est en règle générale attachée au billet nominatif du passager. La revente de kilos entre voyageurs doit être validée juridiquement et avec les compagnies avant ouverture du service.

---

## D. Aspect sécurité

La conception du site et des applications sera faite dans le respect des normes de sécurité en vigueur. Seront appliquées entre autres :

- Communications chiffrées (HTTPS/TLS, certificat SSL, en-tête HSTS) sur tous les supports.
- Domaine protégé : verrouillage du transfert, DNSSEC, compte registrar en double facteur, enregistrement CAA.
- Pare-feu applicatif (WAF) et anti-DDoS devant le VPS (Cloudflare), adresse IP du serveur masquée.
- E-mails authentifiés (SPF, DKIM, DMARC) pour empêcher l’usurpation du domaine.
- Serveur durci : accès SSH par clé uniquement, pare-feu, fail2ban, mises à jour de sécurité automatiques.
- Accès à l’administration restreint : sous-domaine dédié, liste d’adresses IP autorisées ou VPN.
- Hachage des mots de passe selon un algorithme robuste (bcrypt/Argon2) et gestion sécurisée des sessions.
- Authentification renforcée (double facteur) pour les administrateurs.
- Contrôle des droits d’accès côté serveur pour chaque profil.
- Jeton unique (token) dans chaque formulaire et filtrage des données envoyées et reçues.
- Aucun numéro complet de carte bancaire stocké dans la plateforme (paiement délégué au prestataire certifié).
- Environnements séparés de développement, recette et production.
- Sauvegardes et restauration, surveillance des erreurs, journalisation des opérations sensibles (auteur, heure, motif).
- Règles de conservation, d’export et de suppression des données personnelles.
- Retraitement du code en fin de développement pour retirer tout élément exploitable par un individu malveillant.
- etc.

---

## E. Évaluation technique

### 1. Technologies à utiliser

| SGBD | Front-end web | Mobile | Back-end | Intégrations | Versionning |
| --- | --- | --- | --- | --- | --- |
| PostgreSQL | Next.js (React), TypeScript, Tailwind CSS | React Native (Expo) — iOS et Android | Node.js (NestJS), API REST — options : Python (FastAPI / Django) ou Rust (Axum) | Stripe (paiement), FCM (push), Twilio (SMS, WhatsApp, e-mailing SendGrid), API partenaires | GitHub |

**Options de langage back-end :**

- **Node.js (NestJS)** est proposé par défaut : même langage que le site et l’application, développement rapide.
- **Python (FastAPI ou Django)** est conseillé si la plateforme doit intégrer de l’analyse de données ou de l’IA.
- **Rust (Axum)** offre les meilleures performances et une grande sûreté mémoire, au prix d’un développement plus long et de profils plus rares.

Le choix sera arrêté au cadrage ; il peut modifier le chiffrage et le planning du back-end.

Une base de code mobile unique couvre iOS et Android. Hébergement cloud avec environnements distincts ; architecture, hébergement et prestataires documentés. Les choix définitifs, notamment le prestataire de paiement, seront confirmés au cadrage.

### 2. Hébergement, domaine et sécurité

Compte tenu de l’ampleur du projet (site, applications, API, interface agents, paiements), l’hébergement se fera sur serveurs privés virtuels (VPS), et non sur un hébergement mutualisé.

| Élément | Configuration proposée |
| --- | --- |
| VPS de production | 8 vCPU, 24 Go de RAM, 200 Go SSD NVMe, Linux Ubuntu LTS, anti-DDoS inclus (ex. OVHcloud). Évolutif sans migration. |
| VPS de recette | 4 vCPU, 8 Go de RAM : tests et démonstrations, séparés de la production. |
| Déploiement | Conteneurs Docker, proxy Nginx, déploiement continu depuis GitHub. |
| Sauvegardes | Quotidiennes, chiffrées, copiées sur un stockage externe ; rétention 30 jours ; restauration testée. |
| Supervision | Disponibilité, ressources et erreurs surveillées, alertes en temps réel. |
| Nom de domaine | skybaggagesignature.com (à vérifier) et extensions de protection ; sous-domaines api., admin. et agents. |
| Sécurité du domaine | DNS via Cloudflare (WAF, anti-DDoS, CDN), DNSSEC, SSL/TLS, verrouillage registrar, SPF/DKIM/DMARC. |
| Données personnelles | Conformité aux lois des pays concernés ; en Côte d’Ivoire, déclaration auprès de l’ARTCI. |

### 3. Ressources humaines

| Désignation | Quantité de ressource |
| --- | --- |
| Chef de projet / Génie logiciel | 01 |
| UI/UX Designer / Infographe | 01 |
| Développeur back-end | 01 |
| Développeur front-end web | 01 |
| Développeur mobile | 01 |
| Testeur / QA | 01 |
| Webmaster / DevOps | 01 |

---

## F. Évaluation financière

Estimation indicative, à confirmer après validation des décisions listées en H.

| Désignation | Coût (FCFA HT) |
| --- | --- |
| Cadrage, analyse et conception UI/UX | 1 500 000 |
| Site Internet responsive | 2 500 000 |
| Applications mobiles iOS / Android | 4 000 000 |
| Administration, interface agents et espace partenaires | 2 500 000 |
| Module QR code et suivi des bagages | 1 500 000 |
| Intégrations paiement, assurance et notifications | 1 500 000 |
| Intégration Twilio : SMS, WhatsApp Business et e-mailing (SendGrid) | 1 200 000 |
| Multilingue (FR, EN, ES, PT) | 500 000 |
| Mise en place VPS, domaine et sécurisation (Cloudflare, DNSSEC, SSL, SPF/DKIM/DMARC, sauvegardes, supervision) | 800 000 |
| Recette, mise en production et publication sur les stores | 800 000 |
| Documentation et formation | 400 000 |
| **Montant total hors remise** | **17 200 000** |
| **Montant total** | **17 200 000 FCFA HT** |

### Frais récurrents d’exploitation (payés par le client, hors total)

| Désignation | Coût estimé (FCFA/an) |
| --- | --- |
| VPS de production (8 vCPU, 24 Go RAM, 200 Go NVMe) | 200 000 |
| VPS de recette (4 vCPU, 8 Go RAM) | 80 000 |
| Stockage externe des sauvegardes | 40 000 |
| Nom de domaine principal et extensions de protection | 35 000 |
| Cloudflare Pro (WAF) — le plan gratuit est possible au démarrage | 170 000 |
| Compte développeur Apple (99 USD/an) | 56 000 |
| **Total récurrent estimé** | **≈ 581 000 / an** |

Montants indicatifs, selon le fournisseur retenu et le taux de change.

S’y ajoutent :

- compte Google Play (25 USD, une seule fois) ;
- consommation Twilio à l’usage (SMS, WhatsApp, e-mails, numéros) ;
- commissions du prestataire de paiement ;
- prime d’assurance.

### Options phase 2 (non incluses dans le total)

| Désignation | Coût (FCFA HT) |
| --- | --- |
| Connexion IATA NDC via agrégateur certifié : achat de bagages supplémentaires directement auprès des compagnies | 2 500 000 |
| Connexion au suivi SITA (Bag Journey / WorldTracer), sous réserve d’accord d’une compagnie | 1 500 000 |

Le choix de Python ou de Rust pour le back-end peut ajuster le poste correspondant.

Maintenance et évolutions après lancement : forfait optionnel de **250 000 FCFA HT par mois**.

TVA en sus selon le régime applicable.

**Modalités de paiement proposées :**

- 40 % à la commande ;
- 30 % à la validation de la recette ;
- 30 % à la mise en production.

---

## G. Planning de réalisation

La réalisation se déroulera sur une durée de **cent cinq (105) jours** (J1 à J105), certaines tâches étant menées en parallèle.

| Tâches | Durée (jours) | Début | Fin |
| --- | --- | --- | --- |
| Cadrage, règles commerciales, analyse de la base de données, commande des VPS et du domaine | 5 | J1 | J5 |
| Maquettage des écrans et validation des maquettes | 15 | J6 | J20 |
| Développement back-end, API et base de données | 30 | J21 | J50 |
| Développement du site responsive | 25 | J36 | J60 |
| Développement des applications iOS / Android | 35 | J41 | J75 |
| Administration, interface agents et espace partenaires | 20 | J51 | J70 |
| Intégrations : paiement, assurance, notifications, Twilio (SMS, WhatsApp, e-mailing), QR et suivi | 15 | J66 | J80 |
| Tests unitaires, d’intégration et application des correctifs (recette) | 10 | J81 | J90 |
| Pilote sur un périmètre limité | 10 | J91 | J100 |
| Sécurisation finale du VPS et du domaine, mise en ligne, publication sur les stores et formation | 5 | J101 | J105 |

Les délais de validation des stores (Apple, Google) et des partenaires (assureur, paiement) peuvent décaler la date de lancement.

---

## H. Recette et décisions à valider

La validation porte sur le rendu visuel et sur les parcours complets, y compris leurs erreurs, en environnement de recette.

| Contrôle | Résultat attendu |
| --- | --- |
| Fidélité visuelle | Couleurs, logo, typographies, cartes et navigation conformes aux références. |
| Langues et écrans | Parcours cohérents en FR, EN, ES et PT sur les appareils retenus. |
| Périmètre géographique | Uniquement les aéroports validés des huit pays, en achat comme en revente. |
| Offres | Économique 12/23 kg ; Business 18/32 kg ; éligibilité appliquée. |
| Récapitulatif | 5 € d’assurance selon la règle ; taxes et total corrects. |
| Achats concurrents | Pas de double vente, double débit ou stock négatif. |
| Revente | Annonce, contrôle, vente et versement testés de bout en bout. |
| QR et confidentialité | Association correcte ; aucun accès au dossier d’un autre voyageur. |
| Suivi | Événements issus des sources autorisées ; dernière mise à jour visible. |
| Incidents financiers | Annulation et remboursement correctement tracés. |
| Synchronisation | Même dossier à jour sur site et application. |
| Exploitation | Sauvegarde restaurée ; erreurs suivies ; recette distincte de la production. |

Un procès-verbal de recette liste les anomalies, leur priorité, leur responsable et leur date de résolution.

Les anomalies bloquant les paiements, la confidentialité ou la fiabilité des réservations sont corrigées avant lancement.

### Décisions nécessaires au devis définitif

- Aéroports précis dans les huit pays.
- Compagnies et trajets du lancement.
- Modalités de transfert des kilos.
- Prix et commissions.
- Versements vendeurs.
- Annulations et remboursements.
- Assureur et garanties.
- Sources du suivi : scans agents seuls ou connexion SITA.
- Recours ou non à NDC.
- Fournisseur VPS et nom de domaine.
- Devises et moyens de paiement.
- Justificatifs.
- Budget.
- Date cible et responsables de validation.

### Livrables

- Écrans finalisés et leurs états.
- Site, applications, administration et interface agents.
- Code source complet sans secrets.
- Documentation : installation, architecture, API, déploiement, maintenance.
- Scénarios et résultats de recette.
- Procédure de mise en production.
- Formation.

Les droits de livraison et d’exploitation, licences, garanties et maintenance seront précisés au contrat.

---

## Validation du document

| Rubrique | Renseignement |
| --- | --- |
| Version / date | 1.2 — 25 novembre 2026 |
| Responsable SKY BAGGAGE SIGNATURE | à compléter |
| Prestataire | à compléter |
| Date d’approbation et réserves | à compléter |