AONOA-02 — PROTOTYPE INTERACTIF

Ce paquet transforme le concept en une PWA web installable sur Android.

CONTENU
- index.html : interface AonoA-01
- assets/aonoa_avatar.jpg : portrait fourni
- manifest.webmanifest : installation comme application web
- assets/icon.svg : icône
- server.mjs : petit serveur local de test

FONCTIONS
- animation de respiration
- balayage holographique et anneau
- synthèse vocale du navigateur
- reconnaissance vocale si le navigateur la prend en charge
- conversation écrite
- endpoint /api/chat prêt à être remplacé par un vrai moteur IA
- identité AONOA-001
- mode local de secours

TEST RAPIDE
1. Décompresser.
2. Ouvrir index.html dans Chrome.
3. Pour la reconnaissance vocale, utiliser Chrome Android et autoriser le micro.
4. Pour tester /api/chat, lancer un serveur local Node.js:
   node server.mjs
   puis ouvrir http://localhost:8080

IMPORTANT
Une "photo de profil" PNG/JPG sur WhatsApp/Instagram/etc. ne peut pas exécuter ce programme.
Pour ces plateformes, utilisez l'image comme profil et partagez le lien AonoA vers cette application.
Pour avoir un lien public universel, il faudra héberger ce dossier sur un domaine/serveur HTTPS.
Aucun domaine public réel n'est créé par ce prototype et aucun faux lien n'est inclus.

PROCHAINE COUCHE
- vrai moteur IA côté serveur
- mémoire persistante
- voix personnalisée
- animation labiale/visage
- modèle 3D/AR
- authentification et identité AONOA-001
- page publique partageable + QR code réel
